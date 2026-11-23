import { CheckCircle2 } from "lucide-react";

interface LeadFormSuccessProps {
  readonly onReset: () => void;
}

export function LeadFormSuccess({ onReset }: LeadFormSuccessProps) {
  return (
    <div className="py-12 px-4 text-center flex flex-col items-center">
      <CheckCircle2 className="w-14 h-14 text-theme-accent mb-4" />
      <h3 className="text-2xl font-bold text-theme-text">Solicitação recebida!</h3>
      <p className="mt-3 text-sm text-theme-muted leading-relaxed max-w-md">
        Recebemos suas informações com sucesso. Nosso time de especialistas
        entrará em contato em até 1 dia útil.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 inline-flex items-center text-xs font-semibold text-theme-accent hover:text-theme-hover transition-colors cursor-pointer"
      >
        Enviar outra mensagem
      </button>
    </div>
  );
}

export default LeadFormSuccess;
