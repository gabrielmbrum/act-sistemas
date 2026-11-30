import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Política de Privacidade e LGPD",
  description:
    "Política de Privacidade e Proteção de Dados Pessoais da Act Sistemas conforme a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).",
  alternates: {
    canonical: "/politica-de-privacidade",
  },
};

export default function PoliticaDePrivacidadePage() {
  const contactEmail = process.env.EMAIL_TO || process.env.CONTACT_EMAIL || "contato@actsis.com.br";

  return (
    <section
      aria-label="Política de Privacidade"
      className="relative w-full min-h-screen bg-theme-bg pt-28 pb-20 md:pt-36 md:pb-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        {/* Link de retorno */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-theme-muted hover:text-theme-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar para a página inicial</span>
          </Link>
        </div>

        {/* Cabeçalho */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-theme-text leading-tight">
            Política de Privacidade e Proteção de Dados
          </h1>
          <p className="text-sm text-theme-muted mt-3">
            Conformidade LGPD — Lei nº 13.709/2018 <span className="mx-2 text-theme-border">|</span> Última atualização: Novembro de 2026
          </p>

          <p className="text-theme-muted mt-6 leading-relaxed text-sm sm:text-base">
            A <strong className="text-theme-text">Act Sistemas</strong> valoriza a transparência e a segurança das informações de seus clientes, parceiros e visitantes. Esta Política de Privacidade descreve de forma clara como coletamos, utilizamos, armazenamos e protegemos os seus dados pessoais ao utilizar nosso site institucional (<strong className="text-theme-text">actsis.com.br</strong>) e nosso formulário de agendamento de consultoria, em total conformidade com a{" "}
            <strong className="text-theme-text">Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº 13.709/2018)</strong>.
          </p>

          <div className="my-8 border-t border-theme-border" />

          {/* Seções da Política (apenas tópicos, sem ícones/emojis) */}
          <div className="space-y-8 text-sm sm:text-base text-theme-muted leading-relaxed">
            {/* 1. Dados Coletados */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                1. Quais dados pessoais coletamos
              </h2>
              <p className="mb-3">
                Coletamos apenas os dados estritamente necessários fornecidos voluntariamente por você ao preencher o formulário de solicitação de consultoria em nosso site:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-theme-text/90">
                <li><strong>Nome completo:</strong> para identificação e atendimento personalizado;</li>
                <li><strong>E-mail corporativo:</strong> para retorno da solicitação e envio de propostas ou informações técnicas;</li>
                <li><strong>WhatsApp / Telefone celular:</strong> para contato ágil e alinhamento do agendamento da consultoria;</li>
                <li><strong>Nome da empresa:</strong> para contextualização do cenário corporativo B2B;</li>
                <li><strong>Área de interesse e mensagem opcional:</strong> para direcionar o especialista mais adequado à sua necessidade (ERP Protheus, Integrações API, Fábrica de Software, Power BI ou Cloud);</li>
                <li><strong>Dados técnicos de segurança:</strong> endereço IP e cabeçalhos básicos da requisição, utilizados exclusivamente para prevenção contra fraudes, abusos e ataques automatizados (rate limiting e anti-spam).</li>
              </ul>
            </div>

            {/* 2. Finalidade */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                2. Finalidade do tratamento dos dados
              </h2>
              <p className="mb-3">
                Os dados informados são tratados exclusivamente para as seguintes finalidades (art. 7º, incisos V e IX da LGPD), sem o envio de newsletters ou spam:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-theme-text/90">
                <li><strong>Atendimento e agendamento de consultoria:</strong> responder à sua solicitação de diagnóstico técnico gratuito e agendar a reunião com nossos consultores seniores;</li>
                <li><strong>Elaboração de propostas comerciais:</strong> preparar escopos técnicos ou orçamentos solicitados durante o atendimento;</li>
                <li><strong>Segurança da plataforma:</strong> proteger nosso site e infraestrutura contra disparos automatizados de spam e sobrecarga.</li>
              </ul>
            </div>

            {/* 3. Compartilhamento com Terceiros */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                3. Compartilhamento de dados com terceiros
              </h2>
              <p className="mb-3">
                A <strong className="text-theme-text">Act Sistemas não vende, aluga nem comercializa</strong> seus dados pessoais. O compartilhamento ocorre unicamente com provedores de infraestrutura tecnológica essenciais para a operação segura do site e entrega da sua mensagem:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-2 text-theme-text/90">
                <li><strong>Serviço de disparo transacional de e-mail (Resend):</strong> responsável por processar e entregar com criptografia a sua solicitação diretamente à caixa de entrada da nossa equipe;</li>
                <li><strong>Hospedagem e infraestrutura Web (Vercel):</strong> provedor onde o site está hospedado com certificado SSL/HTTPS e proteção de rede;</li>
                <li><strong>Atendimento via WhatsApp:</strong> caso você opte por clicar no botão de atendimento via WhatsApp ou nossa equipe entre em contato pelo número informado.</li>
              </ul>
            </div>

            {/* 4. Tempo de Armazenamento */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                4. Por quanto tempo guardamos seus dados
              </h2>
              <p>
                Seus dados pessoais são mantidos somente pelo período necessário para cumprir as finalidades para as quais foram coletados — isto é, durante o processo de atendimento comercial, realização da consultoria e eventual vigência contratual, ou pelo prazo de até <strong className="text-theme-text">24 (vinte e quatro) meses</strong> após o último contato para histórico de relacionamento B2B. Após esse período, ou mediante sua solicitação expressa, os dados são excluídos ou anonimizados de forma segura, ressalvadas as hipóteses legais de guarda obrigatória previstas no art. 16 da LGPD.
              </p>
            </div>

            {/* 5. Segurança Técnica */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                5. Segurança e proteção das informações
              </h2>
              <p>
                Adotamos medidas técnicas e administrativas rigorosas para proteger seus dados contra acessos não autorizados, perda ou alteração. Todo o tráfego do site é criptografado via protocolo <strong className="text-theme-text">HTTPS/TLS</strong>, nossos formulários contam com validação e sanitização em servidor, proteção anti-spam, limitação de requisições (Rate Limiting) e cabeçalhos avançados de segurança HTTP.
              </p>
            </div>

            {/* 6. Direitos do Titular e Contato para Exclusão */}
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-theme-text mb-3">
                6. Seus direitos e como solicitar a exclusão dos dados
              </h2>
              <p>
                Nos termos do art. 18 da LGPD, você pode solicitar a qualquer momento: a confirmação da existência de tratamento, o acesso aos seus dados, a correção de dados incompletos ou desatualizados, a revogação do consentimento e a <strong className="text-theme-text">exclusão definitiva dos seus dados pessoais</strong> dos nossos registros de contato.
              </p>
            </div>
          </div>

          {/* Footnote de contato LGPD */}
          <div className="mt-10 pt-6 border-t border-theme-border">
            <p className="text-xs sm:text-sm text-theme-muted leading-relaxed">
              Para exercer seus direitos ou solicitar a atualização/exclusão dos seus dados, envie um e-mail diretamente para nossa equipe responsável:{" "}
              <a
                href={`mailto:${contactEmail}?subject=Solicitação%20LGPD%20-%20Dados%20Pessoais`}
                className="text-theme-accent hover:text-theme-hover underline underline-offset-4 transition-colors"
              >
                {contactEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
