export type ServiceIconName =
  | "Layers"
  | "Workflow"
  | "AppWindow"
  | "TrendingUp"
  | "Cloud";

export interface ServiceItem {
  readonly slug: string;
  readonly icon: ServiceIconName;
  readonly shortTitle: string;
  readonly description: string;
  readonly ctaLabel: string;
}

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: "consultoria-erp",
    icon: "Layers",
    shortTitle: "Consultoria e Sustentação de ERP",
    description:
      "Atuamos de ponta a ponta no seu ERP — da implantação modular ou completa ao suporte diário especializado e alocação de consultores para acelerar projetos dentro da sua operação.",
    ctaLabel: "Explorar consultoria ERP",
  },
  {
    slug: "integracoes-api",
    icon: "Workflow",
    shortTitle: "Integrações e Automação via API",
    description:
      "Conectamos seu ERP a lojas virtuais, CRM, logística, Correios e notas fiscais (XML), eliminando digitação manual e centralizando vendas, estoque e entregas em tempo real.",
    ctaLabel: "Explorar integrações",
  },
  {
    slug: "fabrica-de-software",
    icon: "AppWindow",
    shortTitle: "Fábrica de Software e Aplicativos",
    description:
      "Desenvolvemos sistemas sob medida, portais web e aplicativos mobile moldados às regras do seu negócio para resolver gargalos onde softwares prontos não chegam.",
    ctaLabel: "Explorar fábrica de software",
  },
  {
    slug: "power-bi",
    icon: "TrendingUp",
    shortTitle: "Inteligência de Dados com Power BI",
    description:
      "Transformamos os dados do seu ERP em dashboards interativos e visuais no Power BI, dando clareza imediata para sua gestão tomar decisões rápidas e seguras.",
    ctaLabel: "Explorar Power BI",
  },
  {
    slug: "infraestrutura-cloud",
    icon: "Cloud",
    shortTitle: "Infraestrutura e Migração Cloud",
    description:
      "Planejamos e estruturamos ambientes em nuvem de alta disponibilidade para migrar sua operação física com segurança, escalabilidade e redução de custos.",
    ctaLabel: "Explorar infraestrutura",
  },
];

export interface PainPointItem {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export const PAIN_POINTS: readonly PainPointItem[] = [
  {
    number: "01",
    title: "Sistemas desconectados e retrabalho manual",
    description:
      "Loja virtual, CRM, logística, Correios e notas XML não conversam com o ERP. A equipe perde horas digitando pedidos manualmente e corrigindo falhas de estoque e entrega.",
  },
  {
    number: "02",
    title: "ERP engessado fora da realidade do negócio",
    description:
      "A ferramenta tem potencial, mas não foi moldada às regras da sua operação. O resultado são processos lentos e setores voltando para planilhas paralelas.",
  },
  {
    number: "03",
    title: "Decisões no escuro por falta de visibilidade",
    description:
      "Cada área controla os números de um jeito e a gestão demora dias para consolidar relatórios — tomando decisões críticas com dados incompletos ou atrasados.",
  },
  {
    number: "04",
    title: "Operação travada e TI sobrecarregada",
    description:
      "Servidores físicos limitados, demandas acumuladas e um time interno preso apagando incêndios, sem fôlego para evoluir a tecnologia da empresa.",
  },
];

export interface ClientLogoItem {
  readonly name: string;
  readonly logoSrc: string;
}

export const CLIENT_LOGOS: readonly ClientLogoItem[] = [
  { name: "Logix Industrial", logoSrc: "/images/clients/cliente-1.svg" },
  { name: "Nexus Distribuidora", logoSrc: "/images/clients/cliente-2.svg" },
  { name: "Vertex Logística", logoSrc: "/images/clients/cliente-3.svg" },
  { name: "Aura Agro", logoSrc: "/images/clients/cliente-4.svg" },
  { name: "Orion Manufatura", logoSrc: "/images/clients/cliente-5.svg" },
  { name: "Synapse Varejo", logoSrc: "/images/clients/cliente-6.svg" },
  { name: "Prisma Saúde", logoSrc: "/images/clients/cliente-7.svg" },
  { name: "Elevate Engenharia", logoSrc: "/images/clients/cliente-8.svg" },
];

export interface TestimonialItem {
  readonly name: string;
  readonly role: string;
  readonly rating: number;
  readonly quote: string;
}

export const TESTIMONIALS: readonly TestimonialItem[] = [
  {
    name: "Cassio Vasconcellos de Souza Lima",
    role: "Presidente Ophthalmos Rohto S/A",
    rating: 5,
    quote:
      "A Actual Sistemas auxiliou nossa equipe no processo de substituição do nosso ERP, através da implantação do Protheus®. Contando com a expertise dos profissionais da Actual, nossa empresa teve o apoio necessário na manutenção de sua regularidade legal, bem como nos projetos de digitalização de processos, considerando o controle de rastreabilidade e segurança imprescindíveis ao nosso processo produtivo. Atualmente, trabalhamos em conjunto com a Actual Sistemas utilizando métodos ágeis, tanto para manter nosso sistema atualizado, quanto para o desenvolvimento de melhorias em nosso ERP.",
  },
  {
    name: "Shelli Della Dea",
    role: "Resicryl",
    rating: 5,
    quote:
      "A Actual Sistemas tem um atendimento excelente, e desempenha um ótimo trabalho promovendo a satisfação plena dos serviços prestados. Sua equipe presta suporte rápido conforme as necessidades da nossa empresa.",
  },
  {
    name: "Gisele Bressan",
    role: "Analista Fiscal",
    rating: 5,
    quote:
      "Somos clientes da Actual Sistemas há 6 anos e nesse período pudemos melhorar muito a nossa gestão, principalmente equalizando os processos produtivos, onde observamos melhoras significativas em nosso controle de estoque. Os consultores da Actual sempre nos atendem com prontidão, sem contar a grande ajuda que recebemos nesse período de pandemia, que pudemos superar juntos através dessa parceria sólida e de confiança.",
  },
  {
    name: "Viviane Ocampo",
    role: "Gerente Administrativo e Financeiro",
    rating: 5,
    quote:
      "A Actual Sistemas foi a consultoria escolhida para nos apoiar no processo de Implantação e de Desenvolvimento das Integrações do nosso CRM e E-Commerce. A Equipe de consultores da Actual trabalharam junto a nossa Equipe interna, montamos um Time multidisciplinar que garantiu o Sucesso do Projeto, que aconteceu em tempo recorde, com todas as entregas realizadas e sem intermitências ou paradas em nossos processos internos. Foi Sucesso!",
  },
];

export const INTEREST_OPTIONS = [
  "Consultoria e Sustentação de ERP",
  "Integrações e Automação via API",
  "Fábrica de Software e Aplicativos",
  "Inteligência de Dados com Power BI",
  "Infraestrutura e Migração Cloud",
  "Outro assunto",
] as const;

export type InterestOption = (typeof INTEREST_OPTIONS)[number];
