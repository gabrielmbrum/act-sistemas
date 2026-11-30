import { CheckCircle2 } from "lucide-react";

const BENEFITS = [
  "Diagnóstico direto com consultor sênior",
  "Avaliação de integrações, ERP, BI ou Cloud",
  "Plano de ação claro e sem compromisso comercial",
] as const;

export function LeadFormInfo() {
  return (
    <div className="flex flex-col">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-theme-text leading-tight">
        Agende 1 hora de consultoria gratuita com nossos especialistas.
      </h2>
      <p className="text-theme-muted mt-4 leading-relaxed text-sm sm:text-base">
        Tire dúvidas sobre seu ERP, mapeie gargalos de integração e descubra o
        caminho mais seguro para escalar a tecnologia da sua operação — sem
        compromisso.
      </p>

      {/* Lista de 3 benefícios rápidos */}
      <ul className="mt-8 space-y-3.5">
        {BENEFITS.map((benefit) => (
          <li key={benefit} className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-theme-accent" />
            <span className="text-sm font-medium text-theme-text">
              {benefit}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LeadFormInfo;
