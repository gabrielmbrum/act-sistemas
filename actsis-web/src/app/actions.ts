"use server";

import fs from "node:fs";
import path from "node:path";
import { Resend } from "resend";
import { z } from "zod";
import { INTEREST_OPTIONS } from "@/lib/content";
import { generateLeadEmailHtml, generateLeadEmailText } from "@/lib/emailTemplate";

const leadSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo (mínimo 2 caracteres)."),
  email: z.string().trim().email("Informe um e-mail corporativo válido."),
  phone: z
    .string()
    .trim()
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 11;
    }, "Informe um número com DDD válido (pelo menos 10 dígitos)."),
  company: z.string().trim().min(2, "Informe o nome da sua empresa."),
  interest: z.enum(INTEREST_OPTIONS),
  message: z
    .string()
    .trim()
    .max(1000, "A mensagem deve ter no máximo 1000 caracteres.")
    .optional()
    .or(z.literal("")),
  website: z.string().optional(),
});

export type LeadFormData = z.infer<typeof leadSchema>;

export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message?: string;
  website?: string;
};

export interface SubmitLeadResponse {
  readonly success: boolean;
  readonly message: string;
  readonly fieldErrors?: Record<string, string[]>;
}

export async function submitLeadAction(
  data: LeadInput
): Promise<SubmitLeadResponse> {
  // Proteção Anti-Spam (Honeypot): se o campo invisível foi preenchido por bot/scraper, descarta silenciosamente
  if (data.website && data.website.trim().length > 0) {
    console.warn("🛡️ [HONEYPOT] Tentativa de spam descartada silenciosamente (campo preenchido).");
    return {
      success: true,
      message: "Solicitação recebida com sucesso! Nossa equipe entrará em contato em breve.",
    };
  }

  const result = leadSchema.safeParse(data);

  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0] ?? "");
      if (key) {
        if (!fieldErrors[key]) {
          fieldErrors[key] = [];
        }
        fieldErrors[key].push(issue.message);
      }
    }

    return {
      success: false,
      message: "Por favor, preencha todos os campos obrigatórios corretamente.",
      fieldErrors,
    };
  }

  const apiKey = process.env.RESEND_KEY || process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("❌ [RESEND] Variável RESEND_KEY não configurada no .env");
    return {
      success: false,
      message: "Erro no servidor: chave do Resend (RESEND_KEY) não configurada.",
    };
  }

  const resend = new Resend(apiKey);

  // Remetente: usa onboarding@resend.dev no modo sandbox de testes
  const fromEmail = process.env.EMAIL_FROM || "Act Sistemas <onboarding@resend.dev>";

  // Destinatário: configurável via .env; fallback para g.brum@unesp.br (conta padrão inicial)
  const toEmail = process.env.EMAIL_TO || process.env.CONTACT_EMAIL || "g.brum@unesp.br";

  // Prepara o anexo da logo da empresa para embutir via CID no HTML do e-mail
  const attachments: Array<{
    filename: string;
    content: Buffer;
    contentType: string;
    contentId: string;
  }> = [];

  try {
    const logoPath = path.join(process.cwd(), "public", "images", "logo-golden.png");
    if (fs.existsSync(logoPath)) {
      const logoBuffer = fs.readFileSync(logoPath);
      attachments.push({
        filename: "logo-golden.png",
        content: logoBuffer,
        contentType: "image/png",
        contentId: "actsis-logo",
      });
    }
  } catch (err) {
    console.warn("⚠️ [RESEND] Não foi possível ler o arquivo de logo para anexo:", err);
  }

  try {
    const { data: resendData, error: resendError } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: result.data.email,
      subject: `🎯 Novo Lead: ${result.data.name} — ${result.data.company} (${result.data.interest})`,
      html: generateLeadEmailHtml(result.data),
      text: generateLeadEmailText(result.data),
      attachments: attachments.length > 0 ? attachments : undefined,
    });

    if (resendError) {
      console.error("❌ [RESEND ERROR]:", resendError);
      return {
        success: false,
        message: `Falha no envio pelo Resend: ${resendError.message}`,
      };
    }

    console.log("✅ [RESEND SUCESSO] E-mail enviado com ID:", resendData?.id);

    return {
      success: true,
      message: "Solicitação recebida com sucesso! Nossa equipe entrará em contato em breve.",
    };
  } catch (err) {
    console.error("❌ [SERVER ERROR]:", err);
    return {
      success: false,
      message: "Ocorreu um erro inesperado ao processar sua solicitação. Tente novamente mais tarde.",
    };
  }
}
