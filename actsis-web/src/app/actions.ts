"use server";

import fs from "node:fs";
import path from "node:path";
import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { INTEREST_OPTIONS } from "@/lib/content";
import { generateLeadEmailHtml, generateLeadEmailText } from "@/lib/emailTemplate";

// Rate Limiting em memória por IP (máximo 3 envios a cada 10 minutos)
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  // Limpeza oportunista de entradas expiradas
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now > entry.resetAt) {
      rateLimitStore.delete(key);
    }
  }

  const current = rateLimitStore.get(ip);
  if (!current || now > current.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  current.count += 1;
  return true;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo (mínimo 2 caracteres).")
    .max(120, "O nome deve ter no máximo 120 caracteres."),
  email: z
    .string()
    .trim()
    .max(150, "O e-mail deve ter no máximo 150 caracteres.")
    .email("Informe um e-mail corporativo válido."),
  phone: z
    .string()
    .trim()
    .max(30, "Número de telefone inválido.")
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 11;
    }, "Informe um número com DDD válido (pelo menos 10 dígitos)."),
  company: z
    .string()
    .trim()
    .min(2, "Informe o nome da sua empresa.")
    .max(120, "O nome da empresa deve ter no máximo 120 caracteres."),
  interest: z.enum(INTEREST_OPTIONS),
  message: z
    .string()
    .trim()
    .max(1000, "A mensagem deve ter no máximo 1000 caracteres.")
    .optional()
    .or(z.literal("")),
  website: z.string().optional(),
  turnstileToken: z.string().optional(),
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
  turnstileToken?: string;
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

  // Rate Limiting por IP (máximo 3 envios a cada 10 minutos)
  const reqHeaders = await headers();
  const forwardedFor = reqHeaders.get("x-forwarded-for");
  const clientIp = forwardedFor?.split(",")[0]?.trim() || reqHeaders.get("x-real-ip") || "unknown";

  if (!checkRateLimit(clientIp)) {
    console.warn(`🛡️ [RATE LIMIT] Limite de envios excedido para o IP: ${clientIp}`);
    return {
      success: false,
      message: "Muitas tentativas de envio em sequência. Por favor, aguarde alguns minutos antes de tentar novamente.",
    };
  }

  // Verificação Cloudflare Turnstile (ativa automaticamente se TURNSTILE_SECRET_KEY estiver configurada no servidor)
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!data.turnstileToken) {
      return {
        success: false,
        message: "Por favor, conclua a verificação de segurança anti-bot antes de enviar.",
      };
    }

    try {
      const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: data.turnstileToken,
          remoteip: clientIp,
        }),
      });
      const verifyJson = (await verifyRes.json()) as { success?: boolean };
      if (!verifyJson.success) {
        return {
          success: false,
          message: "Falha na verificação de segurança anti-bot. Recarregue a página e tente novamente.",
        };
      }
    } catch (err) {
      console.error("⚠️ [TURNSTILE] Erro ao validar token Turnstile:", err);
    }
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
    const safeName = sanitizeHeaderValue(result.data.name);
    const safeCompany = sanitizeHeaderValue(result.data.company);
    const safeInterest = sanitizeHeaderValue(result.data.interest);

    const { data: resendData, error: resendError } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: sanitizeHeaderValue(result.data.email),
      subject: `🎯 Novo Lead: ${safeName} — ${safeCompany} (${safeInterest})`,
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
