import { ChevronDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen w-full items-center px-6 pt-24 pb-16 sm:px-10 lg:px-[5vw] xl:px-[6vw] lg:pt-0"
    >
      {/* Conteúdo Hero Adaptável e Proporcional à Largura da Tela */}
      <div className="relative z-10 mx-auto w-full max-w-[1680px]">
        <div className="w-full max-w-[min(100%,68rem)] lg:max-w-[78%] xl:max-w-[72%]">
          {/* Frase de Efeito com escala fluida proporcional à largura */}
          <h1
            id="hero-headline"
            className="mb-5 sm:mb-6 text-[clamp(1.85rem,2.6vw,2.75rem)] font-light tracking-tight text-theme-text leading-[1.15]"
          >
            <strong className="font-bold text-theme-text">
              A tecnologia que acelera sua empresa.
            </strong>
          </h1>

          {/* Subtítulo Institucional B2B com largura lateral proporcional */}
          <p className="mb-6 sm:mb-7 text-[clamp(0.95rem,1.2vw,1.25rem)] font-light text-theme-text/80 leading-relaxed max-w-[min(100%,46rem)] lg:max-w-[76%]">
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
