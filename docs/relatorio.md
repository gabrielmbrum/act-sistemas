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
- Fundo contínuo com efeito suave de parallax (`ContinuousBackground.tsx`).
- Tipografia configurada via `next/font/google` em `src/lib/fonts.ts`.
- Identidade visual e logomarcas atualizadas (`public/images/logo-triangle.png`, `logo-triangle-icon.png`, `logo-triangle-icon2.png`).
- Componentes visuais de UI em `src/components/ui/` (`animated-beam.tsx`, `border-beam.tsx`, `dot-pattern.tsx`).

### 3.2. Seções da Página Inicial (`src/app/page.tsx`)
1. **Header Fixo (`Header.tsx` & `HeaderMobileNav.tsx`):** Barra com efeito de desfoque (*glassmorphism*), links âncora, logo institucional dourada e menu mobile responsivo.
2. **Hero Section (`HeroSection.tsx`):** Proposta de valor clara voltada para decisores de ERP Protheus, CTA para contato e âncora animada para os cenários operacionais.
3. **Cenários & Dores Operacionais (`PainPointsSection.tsx`):** Grade 2x2 abordando retrabalho manual, sistemas isolados, falta de visibilidade e sobrecarga da TI.
4. **Serviços em Accordion (`ServiceGrid.tsx` & `ServiceCard.tsx`):** Grade interativa expansível cobrindo os 5 serviços centrais da empresa, com redirecionamento e preenchimento automático (*autofill*) no formulário de contato.
5. **Diagrama de Ciclo Ponta a Ponta (`EndToEndCycleDiagram.tsx`):** Visualização interativa do fluxo operacional integrado.
6. **Esteira de Clientes (`ClientLogoMarquee.tsx`):** Carrossel infinito em CSS com logos de parceiros e máscara gradiente lateral.
7. **Sobre Nós & Autoridade (`AboutSection.tsx` & `CounterNumber.tsx`):** Apresentação com contadores animados e foto institucional da equipe.
8. **Depoimentos de Clientes (`TestimonialsSection.tsx`):** Prova social com avaliações 5 estrelas e depoimentos reais.
9. **Formulário de Contato Inteligente (`LeadForm.tsx`):** Captação de leads com máscara de telefone, validação, proteção anti-spam (*honeypot*) e feedback de sucesso.
10. **Botão de WhatsApp Flutuante (`WhatsAppButton.tsx`):** Acesso rápido ao atendimento direto.
11. **Rodapé (`Footer.tsx`):** Links para redes sociais (LinkedIn, Instagram, Facebook), copyright e nota jurídica de isenção de marca da TOTVS®.

### 3.3. Backend & Server Actions
- Server Action `submitLeadAction` em `src/app/actions.ts`:
  - Validação estrita via esquema Zod.
  - Template de e-mail corporativo em HTML e texto (`src/lib/emailTemplate.ts`).
  - Anexo embutido da logomarca via CID (`Content-ID`).
  - Botão de resposta direta para o WhatsApp do contato.

---

## 4. Arquitetura Segurada

- **Next.js 16 App Router com React 19:** Combinação equilibrada de React Server Components (RSC) para máxima performance de carregamento e Client Components (`'use client'`) estritamente onde há estado e interatividade.
- **Server Actions no lugar de Rotas REST tradicionais:** Eliminação de rotas de API desnecessárias para processamento seguro de formulários.
- **Atomicidade e Separação de Responsabilidades:**
  - `src/lib/content.ts`: Fonte única da verdade para dados estáticos.
  - `src/lib/emailTemplate.ts`: Formatação de e-mails transacionais.
  - `src/components/`: Componentes modulares abaixo de 150 linhas por arquivo.

---

## 5. Diagnóstico de Otimizações e Status

1. ~~**Correção de Links de Serviços (Prioridade P0):**~~ **Concluído** — Links e redirecionamento para o formulário com *autofill* ajustados.
2. ~~**Atualização do Telefone do WhatsApp (Prioridade P0):**~~ **Concluído** — Número oficial atualizado.
3. ~~**Compressão de Imagens (Prioridade P1):**~~ **Concluído** — Imagens otimizadas em memória/tamanho.
4. ~~**Limpeza de Assets Órfãos (Prioridade P1):**~~ **Concluído** — `favicon.ico` antigo removido e novos logos organizados.
5. ~~**Proteção Anti-Spam (Prioridade P1):**~~ **Concluído** — *Honeypot* implementado na Server Action de leads.
6. ~~**SEO Técnico (Prioridade P2):**~~ **Concluído** — Metadados Open Graph configurados.
7. ~~**Diagrama Interativo (Prioridade P3):**~~ **Concluído** — Implementado via `EndToEndCycleDiagram.tsx` com `animated-beam`, `border-beam` e `dot-pattern`.



