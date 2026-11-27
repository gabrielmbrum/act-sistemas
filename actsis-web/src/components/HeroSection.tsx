import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full items-center px-6 pt-24 pb-16 sm:px-12 lg:px-20 lg:pt-0"
    >
      {/* Conteúdo Central com Escala Reduzida e Equilibrada */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="max-w-4xl">
          {/* Frase de Efeito com destaque em negrito e quebra forçada */}
          <h1 className="mb-4 text-3xl md:text-4xl font-light tracking-tight text-theme-text leading-tight">
            <strong className="font-bold text-theme-text">A Tecnologia que acelera sua empresa.</strong>
          </h1>

          {/* Subtítulo Institucional B2B */}
          <p className="mb-6 sm:mb-7 text-sm sm:text-base font-light text-theme-text/80 leading-relaxed max-w-xl">
            Há mais de 15 anos atuando com excelência na implantação,
            desenvolvimento, sustentação e infraestrutura cloud do ERP Protheus® Totvs®
          </p>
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
