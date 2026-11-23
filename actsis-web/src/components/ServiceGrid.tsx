"use client";

import { useState } from "react";
import { SERVICES } from "@/lib/content";
import { ServiceCard } from "./ServiceCard";

export function ServiceGrid() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="servicos"
      className="relative w-full py-24 sm:py-32 px-6 sm:px-12 lg:px-20 scroll-mt-20 lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho da Seção */}
        <div className="mb-12 sm:mb-16 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-theme-text">
            Onde geramos impacto
          </h2>
          <p className="mt-4 text-sm sm:text-base font-light text-theme-muted max-w-2xl mx-auto leading-relaxed">
            Aplicamos tecnologia nos pontos que realmente movem a sua operação.
          </p>
        </div>

        {/* Container de Cards Accordion Horizontal (Desktop) / Vertical (Mobile) */}
        <div className="flex flex-col lg:flex-row gap-4 lg:h-[360px]">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              isActive={activeIndex === index}
              onSelect={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServiceGrid;
