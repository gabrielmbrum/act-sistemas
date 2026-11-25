"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { PAIN_POINTS } from "@/lib/content";

export function PainPointsSection() {
  return (
    <section id="cenarios" className="relative w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-3xl bg-theme-surface border border-theme-border p-8 md:p-12 lg:p-16 relative overflow-hidden">
          {/* Brilho radial difuso sutil no fundo para profundidade */}
          <div
            className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-theme-accent/5 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-theme-accent/5 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Coluna Esquerda: Posicionamento */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <span className="text-xs sm:text-[13px] font-normal uppercase tracking-[0.2em] text-theme-accent/90 mb-3 block">
                OS OBSTÁCULOS
              </span>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-theme-text leading-tight">
                Sua empresa não deveria perder tempo lutando contra o próprio sistema.
              </h2>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base font-light text-theme-muted leading-relaxed max-w-md">
                Empresas que crescem rápido acabam enfrentando desafios parecidos na sua operação.
              </p>

              <div className="hidden lg:block mt-8">
                <Link
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-xl bg-theme-accent hover:bg-theme-hover text-theme-cta-text font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>Falar com um especialista</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Coluna Direita: Grade 2x2 com os 4 Problemas */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-9 sm:gap-y-10 gap-x-8 lg:gap-x-10">
                {PAIN_POINTS.map((item, index) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex flex-col"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 mb-3">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-theme-accent text-theme-cta-text font-bold text-base sm:text-lg flex items-center justify-center shrink-0">
                        {item.number}
                      </div>
                      <h3 className="text-xl sm:text-[22px] lg:text-2xl font-bold tracking-tight text-theme-text leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-theme-muted">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Botão no Mobile (abaixo dos tópicos) */}
              <div className="mt-10 lg:hidden">
                <Link
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-xl bg-theme-accent hover:bg-theme-hover text-theme-cta-text font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>Falar com um especialista</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PainPointsSection;
