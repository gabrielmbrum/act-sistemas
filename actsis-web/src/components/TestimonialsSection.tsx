"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/content";

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      aria-label="Depoimentos de Clientes"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 scroll-mt-20 lg:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Cabeçalho Centralizado */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-theme-accent mb-3 block">
            NOSSOS FEEDBACKS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-theme-text">
            O que dizem nossos clientes!
          </h2>
        </div>

        {/* Grade 4 Colunas com os Cards de Depoimento */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="flex flex-col h-full rounded-2xl bg-theme-surface border border-theme-border hover:border-theme-accent/40 p-6 md:p-7 transition-colors duration-300"
            >
              {/* Topo do Card: Nome e Cargo/Empresa */}
              <div>
                <h3 className="text-base font-bold text-theme-text">
                  {testimonial.name}
                </h3>
                <p className="mt-1 text-xs text-theme-muted">
                  {testimonial.role}
                </p>

                {/* 5 Estrelas */}
                <div
                  className="my-4 flex items-center gap-1"
                  aria-label={`Avaliação de ${testimonial.rating} estrelas`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      className="h-4 w-4 text-theme-accent fill-theme-accent"
                    />
                  ))}
                </div>
              </div>

              {/* Corpo do Card: Depoimento entre aspas */}
              <blockquote className="flex-1 text-sm leading-relaxed text-theme-muted/90">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
