# Relatório do Projeto — Act Sistemas (`actsis.com.br`)

## 1. Inicialização e Setup

### Comando Inicial
```bash
npx create-next-app@latest actsis-web --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### Decomposição dos Parâmetros
- `npx create-next-app@latest actsis-web`: Baixa e executa o gerador oficial mais recente do Next.js, criando a pasta `actsis-web`, instalando o React/Next.js (`node_modules`) e inicializando o repositório Git;
- `--typescript`: Configura o TypeScript (`tsconfig.json`) para checagem estrita de tipos sem permissão de `any`;
- `--tailwind`: Instala e configura o Tailwind CSS para estilização;
- `--eslint`: Adiciona o ESLint para apontar erros de código e manter o padrão de qualidade;
- `--app`: Ativa o App Router (sistema moderno de rotas com suporte a Server Components e Server Actions);
- `--src-dir`: Coloca todo o código-fonte dentro de uma pasta `src/` (mantendo a raiz do projeto limpa apenas com arquivos de configuração);
- `--import-alias "@/*"`: Cria o atalho `@/` apontando para `src/`. Assim as importações são feitas de forma limpa como `@/components/Header` em vez de caminhos relativos.

---

## 2. Dependências Adicionadas

- `resend`: SDK oficial para disparo transacional de e-mails corporativos via API.
- `zod`: Validação e inferência de esquemas TypeScript no formulário e na Server Action.
- `framer-motion`: Animações declarativas e fluidas (micro-interações e efeitos de scroll/parallax).
- `lucide-react`: Biblioteca de ícones vetoriais modernos e leves.
- `@tailwindcss/turbopack`: Integração de alta performance do Tailwind v4 com o compilador Turbopack do Next.js.

---

## 3. Tudo o Que Foi Implementado

### 3.1. Design System & Identidade Visual
- Sistema de cores centralizado via tokens semânticos no `src/app/globals.css` (`--color-theme-bg`, `--color-theme-surface`, `--color-theme-accent`, etc.).
- Fundo contínuo com efeito suave de parallax (`ContinuousBackground.tsx`), com desativação automática da textura em páginas institucionais de leitura limpa (como `/politica-de-privacidade`).
- Tipografia configurada via `next/font/google` em `src/lib/fonts.ts`.
- Identidade visual e logomarcas atualizadas (`public/images/logo-triangle.png`, `logo-triangle-icon.png`, `logo-triangle-icon2.png`, `logo-golden.webp`).
- Componentes visuais de UI em `src/components/ui/` (`animated-beam.tsx`, `border-beam.tsx`, `dot-pattern.tsx`).

### 3.2. Seções da Página Inicial (`src/app/page.tsx`)
1. **Header Fixo (`Header.tsx` & `HeaderMobileNav.tsx`):** Barra responsiva proporcional à largura da viewport (`max-w-[1680px]`) com efeito *glassmorphism* ao rolar, links âncora centralizados, logo institucional dourada e menu mobile responsivo.
2. **Hero Section (`HeroSection.tsx`):** Proposta de valor voltada para decisores de ERP Protheus com aproveitamento amplo de tela, CTA para contato e âncora animada para os cenários operacionais.
3. **Cenários & Dores Operacionais (`PainPointsSection.tsx`):** Grade abordando sistemas desconectados, retrabalho manual, falta de visibilidade e ERP engessado.
4. **Serviços em Accordion (`ServiceGrid.tsx` & `ServiceCard.tsx`):** Grade interativa expansível cobrindo os 5 serviços centrais da empresa, com animação suave de *fade in/out*, descrições sempre presentes no DOM para indexação de SEO e redirecionamento com preenchimento automático (*autofill*) no formulário de contato.
5. **Diagrama de Ciclo Ponta a Ponta (`EndToEndCycleDiagram.tsx`):** Visualização interativa do fluxo operacional integrado.
6. **Esteira de Clientes (`ClientLogoMarquee.tsx`):** Carrossel infinito em CSS com logos de parceiros e máscara gradiente lateral.
7. **Sobre Nós & Autoridade (`AboutSection.tsx` & `CounterNumber.tsx`):** Apresentação com contadores animados e foto institucional da equipe.
8. **Carrossel de Depoimentos (`TestimonialsSection.tsx`):** Prova social interativa em formato de carrossel com controles de navegação, avaliações 5 estrelas e depoimentos reais de clientes.
9. **Formulário de Contato Inteligente (`LeadForm.tsx`, `LeadFormFields.tsx`, `LeadFormInfo.tsx` & `LeadFormSuccess.tsx`):** Captação de leads com máscara de telefone, validação, proteção anti-spam, link para a Política de Privacidade (LGPD) e feedback de sucesso.
10. **Botão de WhatsApp Flutuante (`WhatsAppButton.tsx`):** Acesso rápido ao atendimento direto.
11. **Rodapé (`Footer.tsx`):** Links para redes sociais (LinkedIn, Instagram, Facebook), copyright, link para a Política de Privacidade e LGPD e nota jurídica de isenção de marca da TOTVS®.

### 3.3. Adequação à LGPD & Política de Privacidade (`/politica-de-privacidade`)
- **Página Dedicada (`src/app/politica-de-privacidade/page.tsx`):** Layout limpo com fundo sólido contínuo (`bg-theme-bg`) detalhando em 6 tópicos:
  1. Dados pessoais coletados no formulário;
  2. Finalidade exclusiva de atendimento e agendamento de consultoria (sem envio de newsletters ou spam);
  3. Compartilhamento restrito à infraestrutura técnica (Resend e Vercel);
  4. Tempo de retenção dos dados;
  5. Medidas de segurança e criptografia HTTPS/TLS;
  6. Direitos do titular (art. 18 da LGPD) e nota de rodapé com e-mail direto para solicitação de atualização ou exclusão de dados.
- **Links de Transparência:** Aviso clicável abaixo do botão de envio do formulário (`LeadFormFields.tsx`), link dedicado no rodapé (`Footer.tsx`) e inclusão da rota no `src/app/sitemap.ts`.

### 3.4. Backend, Segurança Técnica & Server Actions
- **Server Action `submitLeadAction` (`src/app/actions.ts`):**
  - **Chaves Protegidas:** Disparo via Resend processado 100% no servidor utilizando variáveis de ambiente (`RESEND_KEY`, `EMAIL_FROM`, `EMAIL_TO`).
  - **Proteção Anti-Spam (Honeypot):** Campo invisível `website` que descarta envios automatizados silenciosamente.
  - **Rate Limiting por IP:** Limitador em memória no servidor que bloqueia abusos (máximo de 3 envios a cada 10 minutos por endereço IP).
  - **Validação e Sanitização:** Esquema Zod estrito com limites máximos de caracteres em todos os campos, higienização contra *Header Injection* (`\r\n`) no assunto/`replyTo` do e-mail e escape completo de HTML (`escapeHtml` em `src/lib/emailTemplate.ts`) contra XSS.
  - **Suporte a Cloudflare Turnstile:** Verificação server-side pronta e ativada automaticamente caso `TURNSTILE_SECRET_KEY` seja configurada no ambiente.
- **Cabeçalhos de Segurança HTTP (`next.config.ts`):**
  - `Strict-Transport-Security` (HSTS)
  - `X-Frame-Options: DENY` (proteção contra clickjacking)
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Content-Security-Policy (CSP)` restringindo origens de scripts, estilos, frames e conexões.

### 3.5. SEO Técnico & Dados Estruturados
- URL canônica (`alternates.canonical`) configurada no `layout.tsx` e na página de Política de Privacidade.
- Metadados completos de Open Graph, Twitter Cards, `robots.ts` e `sitemap.ts`.
- Schema JSON-LD (`Organization`, `ContactPoint` e `OfferCatalog` com todos os serviços da Act Sistemas) injetado no `<head>`.
- Descrições dos cards de serviços mantidas no DOM mesmo quando recolhidos no accordion para garantir indexação completa pelos buscadores.

---

## 4. Arquitetura Segurada

- **Next.js 16 App Router com React 19:** Combinação equilibrada de React Server Components (RSC) para máxima performance de carregamento e Client Components (`'use client'`) estritamente onde há estado e interatividade.
- **Server Actions no lugar de Rotas REST tradicionais:** Eliminação de rotas de API desnecessárias para processamento seguro de formulários.
- **Atomicidade e Separação de Responsabilidades:**
  - `src/lib/content.ts`: Fonte única da verdade para dados estáticos.
  - `src/lib/emailTemplate.ts`: Formatação e sanitização de e-mails transacionais.
  - `src/components/`: Componentes modulares e coesos.

---

## 5. Diagnóstico de Otimizações e Status

1. ~~**Correção de Links de Serviços (Prioridade P0):**~~ **Concluído** — Links e redirecionamento para o formulário com *autofill* ajustados.
2. ~~**Atualização do Telefone do WhatsApp (Prioridade P0):**~~ **Concluído** — Número configurado no botão flutuante e no schema JSON-LD.
3. ~~**Compressão de Imagens (Prioridade P1):**~~ **Concluído** — Imagens otimizadas em memória/tamanho e convertidas para WebP.
4. ~~**Limpeza de Assets Órfãos (Prioridade P1):**~~ **Concluído** — `favicon.ico` antigo removido e novos logos organizados.
5. ~~**Proteção Anti-Spam e Rate Limiting (Prioridade P1):**~~ **Concluído** — *Honeypot*, *Rate Limiting* por IP, sanitização de cabeçalhos e suporte a Turnstile implementados na Server Action.
6. ~~**Adequação à LGPD e Security Headers (Prioridade P1):**~~ **Concluído** — Página `/politica-de-privacidade` criada, links no formulário e rodapé, `X-Frame-Options: DENY` e `Content-Security-Policy` configurados.
7. ~~**SEO Técnico Avançado (Prioridade P2):**~~ **Concluído** — Canonical URLs, Open Graph, JSON-LD com `OfferCatalog` e conteúdo dos serviços preservado no DOM.
8. ~~**Carrossel de Depoimentos e Animações de UI (Prioridade P2):**~~ **Concluído** — Carrossel interativo em `TestimonialsSection.tsx` e transições *fade in/out* nos cards de serviço.
9. ~~**Diagrama Interativo (Prioridade P3):**~~ **Concluído** — Implementado via `EndToEndCycleDiagram.tsx` com `animated-beam`, `border-beam` e `dot-pattern`.
