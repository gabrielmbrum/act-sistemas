import { HeroSection } from "@/components/HeroSection";
import { PainPointsSection } from "@/components/PainPointsSection";
import { ServiceGrid } from "@/components/ServiceGrid";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { AboutSection } from "@/components/AboutSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <>
      {/* Seção Hero Fullscreen com Parallax */}
      <HeroSection />

      {/* Seção de Cenários e Dores Operacionais Resolvidas */}
      <PainPointsSection />

      {/* Seção de Serviços em Accordion Horizontal */}
      <ServiceGrid />

      {/* Faixa de Prova Social com Logos de Clientes (Marquee Infinito) */}
      <ClientLogoMarquee />

      {/* Seção Sobre Nós / Expertise com Métricas Animadas */}
      <AboutSection />

      {/* Seção de Depoimentos e Avaliações de Clientes */}
      <TestimonialsSection />

      {/* Formulário de Contato / Agendamento de Consultoria Gratuita */}
      <LeadForm />

      {/* Próximas seções modulares:
          - ErpIntegrationFlow.tsx (Diagrama interativo Protheus ↔ APIs)
      */}
    </>
  );
}
