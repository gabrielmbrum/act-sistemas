import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full items-center px-6 pt-24 pb-16 sm:px-12 lg:px-20 lg:pt-0"
    >
      {/* Conteúdo Central com Escala Reduzida e Equilibrada */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-xl sm:max-w-2xl">
          {/* Frase de Efeito com destaque em negrito e quebra forçada */}
          <h1 className="mb-4 text-lg font-light sm:text-2xl lg:text-[27px] xl:text-[30px] tracking-tight text-theme-text leading-[1.25]">
            <strong className="font-bold text-theme-text">A Tecnologia que acelera sua empresa.</strong>
          </h1>

          {/* Subtítulo Institucional B2B */}
          <p className="mb-6 sm:mb-7 text-xs sm:text-sm lg:text-[14px] font-light text-theme-text/80 leading-relaxed max-w-xl">
            Há mais de 15 anos atuando com excelência na implantação,
            desenvolvimento, sustentação, infraestrutura e cloud do ERP Protheus® Totvs®
          </p>

          {/* Botão de Ação */}
          <div>
            <Link
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-theme-accent px-5 py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-theme-cta-text shadow-lg shadow-theme-accent/20 transition-all duration-300 hover:bg-theme-hover hover:scale-105 active:scale-95"
            >
              <span>Fale com um Especialista</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Seta Animada Inferior (Sem o texto "explorar") */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#cenarios"
          aria-label="Ir para a próxima seção"
          className="flex items-center justify-center p-2 text-zinc-400 transition-colors hover:text-theme-hover"
        >
          <ChevronDown className="h-6 w-6 animate-bounce text-theme-accent" />
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
