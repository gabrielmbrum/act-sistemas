import type { LeadFormData } from "@/app/actions";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function generateLeadEmailHtml(data: LeadFormData): string {
  const cleanPhone = data.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/55${cleanPhone}`;
  const now = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  });

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Novo Lead - Act Sistemas</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0b0f17; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f3f4f6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0b0f17; padding: 32px 16px;">
    <tr>
      <td align="center">
        <!-- Container Central -->
        <table role="presentation" width="100%" style="max-width: 600px; background-color: #121824; border: 1px solid #1f293d; border-radius: 16px; overflow: hidden;" cellspacing="0" cellpadding="0">
          
          <!-- Cabeçalho com Logo -->
          <tr>
            <td style="padding: 32px 24px 24px 24px; text-align: center; background: linear-gradient(180deg, #182234 0%, #121824 100%); border-bottom: 1px solid #1f293d;">
              <img src="cid:actsis-logo" alt="Act Sistemas" width="200" style="display: inline-block; max-width: 200px; height: auto; margin-bottom: 12px;" />
              <div style="font-size: 12px; color: #d4af37; font-weight: 700; text-transform: uppercase; letter-spacing: 2px;">
                Nova Solicitação de Consultoria
              </div>
            </td>
          </tr>

          <!-- Corpo do E-mail -->
          <tr>
            <td style="padding: 32px 28px;">
              <p style="margin: 0 0 20px 0; font-size: 15px; line-height: 1.6; color: #9ca3af;">
                Um novo contato solicitou diagnóstico pelo formulário institucional do site:
              </p>

              <!-- Card dos Dados do Contato -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border: 1px solid #1f293d; border-radius: 10px; background-color: #0b0f17; margin-bottom: 24px; overflow: hidden;">
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; width: 130px; font-size: 13px; font-weight: 600; color: #9ca3af;">Nome:</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 14px; font-weight: 600; color: #ffffff;">${escapeHtml(data.name)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 13px; font-weight: 600; color: #9ca3af;">Empresa:</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 14px; color: #ffffff;">${escapeHtml(data.company)}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 13px; font-weight: 600; color: #9ca3af;">E-mail:</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 14px;">
                    <a href="mailto:${escapeHtml(data.email)}" style="color: #60a5fa; text-decoration: none;">${escapeHtml(data.email)}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 13px; font-weight: 600; color: #9ca3af;">WhatsApp:</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 14px;">
                    <a href="${whatsappUrl}" target="_blank" style="color: #4ade80; text-decoration: none; font-weight: 600;">
                      ${escapeHtml(data.phone)} ↗
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 13px; font-weight: 600; color: #9ca3af;">Interesse:</td>
                  <td style="padding: 12px 16px; border-bottom: 1px solid #1f293d; font-size: 14px; color: #d4af37; font-weight: 600;">
                    ${escapeHtml(data.interest)}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px 16px; vertical-align: top; font-size: 13px; font-weight: 600; color: #9ca3af;">Mensagem:</td>
                  <td style="padding: 12px 16px; font-size: 14px; line-height: 1.5; color: #e5e7eb; white-space: pre-wrap;">${escapeHtml(data.message || "(Nenhuma mensagem adicional)")}</td>
                </tr>
              </table>

              <!-- Botões de Ação Rápida -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center" style="padding-top: 8px;">
                    <a href="${whatsappUrl}" target="_blank" style="display: inline-block; background-color: #22c55e; color: #000000; text-decoration: none; font-size: 14px; font-weight: 700; padding: 12px 24px; border-radius: 8px; margin: 4px;">
                      Abrir no WhatsApp
                    </a>
                    <a href="mailto:${escapeHtml(data.email)}" style="display: inline-block; background-color: #1f293d; border: 1px solid #374151; color: #e5e7eb; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 20px; border-radius: 8px; margin: 4px;">
                      Responder por E-mail
                    </a>
                  </td>
                </tr>
              </table>

              <div style="margin-top: 32px; padding-top: 20px; border-top: 1px solid #1f293d; font-size: 12px; color: #6b7280; text-align: center;">
                Recebido em ${now} via <strong>actsis.com.br</strong>
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
}

export function generateLeadEmailText(data: LeadFormData): string {
  const now = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
  });

  return `
[NOVO LEAD RECEBIDO — ACT SISTEMAS]

Nome: ${data.name}
Empresa: ${data.company}
E-mail: ${data.email}
WhatsApp/Telefone: ${data.phone}
Interesse: ${data.interest}

Mensagem:
${data.message || "(sem mensagem adicional)"}

Recebido em: ${now}
Origem: Formulário de Contato (actsis.com.br)
`.trim();
}
