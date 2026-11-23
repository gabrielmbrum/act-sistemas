"use server";

import { z } from "zod";
import { INTEREST_OPTIONS } from "@/lib/content";

export const leadSchema = z.object({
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
});

export type LeadFormData = z.infer<typeof leadSchema>;

export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message?: string;
};

export interface SubmitLeadResponse {
  readonly success: boolean;
  readonly message: string;
  readonly fieldErrors?: Record<string, string[]>;
}

export async function submitLeadAction(
  data: LeadInput
): Promise<SubmitLeadResponse> {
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

  // Registro estruturado no servidor — pronto para integração futura com Resend, CRM ou Webhook
  console.log("==================================================");
  console.log("🎯 [NOVO LEAD RECEBIDO — ACT SISTEMAS]");
  console.log({
    nome: result.data.name,
    email: result.data.email,
    telefone: result.data.phone,
    empresa: result.data.company,
    interesse: result.data.interest,
    mensagem: result.data.message || "(sem mensagem)",
    recebidoEm: new Date().toISOString(),
  });
  console.log("==================================================");

  return {
    success: true,
    message: "Solicitação recebida com sucesso! Nossa equipe entrará em contato em breve.",
  };
}
