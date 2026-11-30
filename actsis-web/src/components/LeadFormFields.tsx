import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, Loader2 } from "lucide-react";
import { INTEREST_OPTIONS } from "@/lib/content";

export interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  interest: string;
  message: string;
  website?: string;
}

interface LeadFormFieldsProps {
  readonly form: FormState;
  readonly errors: Record<string, string[]>;
  readonly serverError?: string | null;
  readonly isPending: boolean;
  readonly onChange: (field: keyof FormState, value: string) => void;
  readonly onSubmit: (e: FormEvent) => void;
}

const inputClass =
  "w-full rounded-xl border border-theme-border bg-theme-bg/70 px-4 py-3 text-sm text-theme-text placeholder:text-theme-muted/60 focus:border-theme-accent focus:ring-1 focus:ring-theme-accent focus:outline-none transition-colors";

export function LeadFormFields({
  form,
  errors,
  serverError,
  isPending,
  onChange,
  onSubmit,
}: LeadFormFieldsProps) {
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Campo Honeypot anti-spam (invisível para humanos, armadilha para bots) */}
      <div
        aria-hidden="true"
        className="absolute opacity-0 -z-50 pointer-events-none h-0 w-0 overflow-hidden select-none"
        tabIndex={-1}
      >
        <label htmlFor="website">Website (deixe em branco se for humano)</label>
        <input
          id="website"
          type="text"
          name="website"
          value={form.website || ""}
          onChange={(e) => onChange("website", e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-theme-text mb-1.5">Nome completo *</label>
          <input
            type="text"
            placeholder="Seu nome"
            value={form.name}
            onChange={(e) => onChange("name", e.target.value)}
            className={inputClass}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name[0]}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-theme-text mb-1.5">E-mail corporativo *</label>
          <input
            type="email"
            placeholder="voce@empresa.com.br"
            value={form.email}
            onChange={(e) => onChange("email", e.target.value)}
            className={inputClass}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email[0]}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-theme-text mb-1.5">WhatsApp / Celular *</label>
          <input
            type="tel"
            placeholder="(00) 00000-0000"
            value={form.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            className={inputClass}
          />
          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone[0]}</p>}
        </div>
        <div>
          <label className="block text-xs font-medium text-theme-text mb-1.5">Empresa *</label>
          <input
            type="text"
            placeholder="Nome da sua empresa"
            value={form.company}
            onChange={(e) => onChange("company", e.target.value)}
            className={inputClass}
          />
          {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company[0]}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="interest-select" className="block text-xs font-medium text-theme-text mb-1.5">
          Como podemos ajudar? *
        </label>
        <div className="relative">
          <select
            id="interest-select"
            value={form.interest}
            onChange={(e) => onChange("interest", e.target.value)}
            className={`${inputClass} appearance-none pr-12 cursor-pointer peer`}
          >
            {INTEREST_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-theme-surface text-theme-text">
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 flex items-center text-theme-muted peer-focus:text-theme-accent transition-colors">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>
        {errors.interest && <p className="text-red-400 text-xs mt-1">{errors.interest[0]}</p>}
      </div>

      <div>
        <label className="block text-xs font-medium text-theme-text mb-1.5">Mensagem (opcional)</label>
        <textarea
          rows={3}
          placeholder="Conte brevemente sobre o seu cenário atual ou desafio..."
          value={form.message}
          onChange={(e) => onChange("message", e.target.value)}
          className={`${inputClass} resize-none`}
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message[0]}</p>}
      </div>

      {serverError && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400 leading-relaxed">
          {serverError}
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-theme-accent hover:bg-theme-hover text-theme-cta-text font-semibold py-4 px-6 transition-colors disabled:opacity-60 cursor-pointer"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando solicitação...</span>
            </>
          ) : (
            <>
              <span>Agendar consultoria gratuita</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="text-xs text-theme-muted/80 text-center mt-3 leading-relaxed">
          Ao enviar, você concorda com nossa{" "}
          <Link
            href="/politica-de-privacidade"
            className="text-theme-accent hover:text-theme-hover underline underline-offset-2 transition-colors"
          >
            Política de Privacidade
          </Link>
          . Seus dados estão protegidos conforme a LGPD.
        </p>
      </div>
    </form>
  );
}

export default LeadFormFields;
