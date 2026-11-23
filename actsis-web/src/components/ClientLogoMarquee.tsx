"use client";

import { useState } from "react";
import Image from "next/image";
import { CLIENT_LOGOS, type ClientLogoItem } from "@/lib/content";

function LogoItem({ client }: { readonly client: ClientLogoItem }) {
  const [hasError, setHasError] = useState<boolean>(false);

  if (hasError) {
    return (
      <span className="text-sm md:text-base font-bold tracking-wider text-theme-muted uppercase select-none hover:text-theme-text transition-colors whitespace-nowrap">
        {client.name}
      </span>
    );
  }

  return (
    <Image
      src={client.logoSrc}
      alt={client.name}
      width={160}
      height={36}
      style={{ width: "auto" }}
      className="h-8 md:h-9 w-auto object-contain brightness-0 invert opacity-60 hover:opacity-100 transition-opacity duration-300"
      onError={() => setHasError(true)}
    />
  );
}

export function ClientLogoMarquee() {
  // Quádrupla repetição para garantir esteira infinita contínua sem quebras em qualquer resolução
  const marqueeItems: readonly ClientLogoItem[] = [
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
    ...CLIENT_LOGOS,
  ];

  return (
    <section
      id="clientes"
      aria-label="Clientes e Parceiros"
      className="relative w-full border-y border-theme-border/70 bg-theme-surface/40 py-5 md:py-8 overflow-hidden scroll-mt-20 lg:scroll-mt-24"
    >
      <style>{`
        @keyframes marquee-scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-track {
          display: flex;
          width: max-content;
          will-change: transform;
          animation: marquee-scroll 35s linear infinite;
        }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bloco de Texto Centralizado Acima do Carrossel */}
        <div className="mb-3 md:mb-6 text-center">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-widest text-theme-muted">
            Alguns de nossos clientes e parceiros
          </p>
        </div>

        {/* Esteira de Logos com Efeito Carrossel Infinito e Máscara Suave */}
        <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee-track items-center gap-12 sm:gap-16">
            {marqueeItems.map((client, index) => (
              <div
                key={`${client.name}-${index}`}
                className="flex shrink-0 items-center justify-center px-2"
              >
                <LogoItem client={client} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ClientLogoMarquee;
