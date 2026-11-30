"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/content";
import { cn } from "@/lib/utils";

const AUTO_ROTATE_MS = 7000;
const SIDE_CARD_SCALE_DESKTOP = 0.66;
const SIDE_CARD_SCALE_TABLET = 0.62;
const SIDE_CARD_OPACITY = 0.32;

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

/**
 * Define uma largura base proporcional ao volume de texto do depoimento,
 * evitando cards excessivamente largos para textos curtos ou estreitos demais para textos longos.
 */
function getIdealCardWidth(quoteLength: number): number {
  if (quoteLength < 240) return 420;
  if (quoteLength < 460) return 520;
  return 580;
}

export function TestimonialsSection() {
  const total = TESTIMONIALS.length;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [stageWidth, setStageWidth] = useState<number>(1200);
  const [stageHeight, setStageHeight] = useState<number | null>(null);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const isPaused = isHovering || isFocused;
  const showSideCards = stageWidth >= 768;
  const sideScale = stageWidth >= 1024 ? SIDE_CARD_SCALE_DESKTOP : SIDE_CARD_SCALE_TABLET;

  // Movimento da esquerda para a direita: o card da esquerda entra no centro e o central vai para a direita
  const rotateLeftToRight = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const rotateRightToLeft = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Rotação automática a cada 7 segundos (esquerda -> direita)
  useEffect(() => {
    if (isPaused) return;

    const timer = window.setTimeout(() => {
      rotateLeftToRight();
    }, AUTO_ROTATE_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, rotateLeftToRight]);

  // Mede largura do palco e altura proporcional dos cards visíveis
  const measureStage = useCallback(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const currentStageWidth = stageEl.clientWidth;
    if (currentStageWidth > 0) {
      setStageWidth(currentStageWidth);
    }

    const activeEl = cardRefs.current[activeIndex];
    const activeHeight = activeEl ? activeEl.offsetHeight : 0;

    let maxVisibleHeight = activeHeight;
    if (currentStageWidth >= 768) {
      const leftIdx = (activeIndex - 1 + total) % total;
      const rightIdx = (activeIndex + 1) % total;
      const currentSideScale =
        currentStageWidth >= 1024 ? SIDE_CARD_SCALE_DESKTOP : SIDE_CARD_SCALE_TABLET;
      const leftHeight = (cardRefs.current[leftIdx]?.offsetHeight ?? 0) * currentSideScale;
      const rightHeight = (cardRefs.current[rightIdx]?.offsetHeight ?? 0) * currentSideScale;
      maxVisibleHeight = Math.max(maxVisibleHeight, leftHeight, rightHeight);
    }

    if (maxVisibleHeight > 0) {
      setStageHeight(Math.ceil(maxVisibleHeight) + 32);
    }
  }, [activeIndex, total]);

  useEffect(() => {
    measureStage();

    const observer = new ResizeObserver(() => {
      measureStage();
    });

    if (stageRef.current) {
      observer.observe(stageRef.current);
    }
    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [measureStage]);

  const getResponsiveCardWidth = (quoteLength: number): number => {
    const ideal = getIdealCardWidth(quoteLength);
    if (!showSideCards) {
      return Math.min(ideal, Math.max(260, stageWidth - 16));
    }
    const maxFraction = stageWidth >= 1024 ? 0.5 : 0.56;
    return Math.min(ideal, Math.round(stageWidth * maxFraction));
  };

  const activeCardWidth = getResponsiveCardWidth(TESTIMONIALS[activeIndex].quote.length);

  return (
    <section
      id="depoimentos"
      aria-label="Depoimentos de Clientes"
      className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-[5vw] scroll-mt-20 lg:scroll-mt-24 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Cabeçalho Centralizado */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-theme-accent mb-3 block">
            NOSSOS FEEDBACKS
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-theme-text">
            O que dizem nossos clientes!
          </h2>
        </div>

        {/* Roleta de Depoimentos */}
        <div
          ref={stageRef}
          className="relative mt-10 sm:mt-12 flex w-full items-center justify-center transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            height: stageHeight ? `${stageHeight}px` : undefined,
            minHeight: stageHeight ? undefined : "340px",
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") {
              setIsHovering(true);
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") {
              setIsHovering(false);
            }
          }}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setIsFocused(false);
            }
          }}
        >
          {TESTIMONIALS.map((testimonial, index) => {
            const offset = getCircularOffset(index, activeIndex, total);
            const isCenter = offset === 0;
            const isSide = offset === -1 || offset === 1;
            const cardWidth = getResponsiveCardWidth(testimonial.quote.length);

            let xOffset = 0;
            let scale = 1;
            let opacity = 1;
            let zIndex = 20;

            if (isCenter) {
              xOffset = 0;
              scale = 1;
              opacity = 1;
              zIndex = 20;
            } else if (isSide && showSideCards) {
              const scaledSideWidth = cardWidth * sideScale;
              const desiredOffset = activeCardWidth / 2 + scaledSideWidth / 2 + 24;
              const maxOffset = Math.max(0, stageWidth / 2 - scaledSideWidth / 2 - 8);
              xOffset = offset * Math.min(desiredOffset, maxOffset);
              scale = sideScale;
              opacity = SIDE_CARD_OPACITY;
              zIndex = 10;
            } else {
              // Card oculto atrás do central na órbita da roleta (ou laterais no mobile)
              xOffset = !showSideCards && isSide ? offset * Math.min(stageWidth * 0.7, 260) : 0;
              scale = 0.52;
              opacity = 0;
              zIndex = 0;
            }

            const isInteractiveSide = isSide && showSideCards;

            return (
              <motion.article
                key={testimonial.name}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                role={isInteractiveSide ? "button" : undefined}
                tabIndex={isInteractiveSide ? 0 : -1}
                aria-hidden={!isCenter && !isInteractiveSide}
                aria-label={
                  isInteractiveSide
                    ? `Ver depoimento de ${testimonial.name}`
                    : undefined
                }
                onClick={() => {
                  if (!isCenter) {
                    setActiveIndex(index);
                  }
                }}
                onKeyDown={(e) => {
                  if (isInteractiveSide && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                initial={false}
                animate={{
                  x: xOffset,
                  scale,
                  opacity,
                }}
                whileHover={
                  isInteractiveSide
                    ? {
                        opacity: 0.58,
                        scale: sideScale + 0.03,
                      }
                    : undefined
                }
                transition={{
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  width: `${cardWidth}px`,
                  zIndex,
                  pointerEvents: isCenter || isInteractiveSide ? "auto" : "none",
                }}
                className={cn(
                  "absolute flex flex-col rounded-2xl border overflow-hidden p-7 sm:p-8 md:p-9 transition-[border-color,box-shadow,background-color] duration-500",
                  isCenter
                    ? "bg-theme-surface border-theme-accent/55 shadow-2xl shadow-theme-accent/10"
                    : "bg-theme-surface/80 border-theme-border/60 hover:border-theme-accent/40 cursor-pointer select-none"
                )}
              >
                {/* Topo do Card: Nome e Cargo/Empresa */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-theme-text">
                    {testimonial.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-theme-muted">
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

                {/* Corpo do Card: Depoimento entre aspas proporcional ao conteúdo */}
                <blockquote
                  className={cn(
                    "text-sm sm:text-[15.5px] leading-relaxed transition-colors duration-300",
                    isCenter ? "text-theme-text/90" : "text-theme-muted/85"
                  )}
                >
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Barra sutil de progresso dos 7 segundos no card ativo */}
                {isCenter && !isPaused && (
                  <motion.div
                    key={`testimonial-progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ROTATE_MS / 1000, ease: "linear" }}
                    style={{ transformOrigin: "left" }}
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-theme-accent/70"
                    aria-hidden="true"
                  />
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Controles de Navegação e Indicadores */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={rotateLeftToRight}
            aria-label="Ver depoimento à esquerda"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-theme-surface/80 text-theme-muted transition-colors hover:border-theme-accent/60 hover:text-theme-accent cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Selecionar depoimento">
            {TESTIMONIALS.map((testimonial, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={testimonial.name}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Depoimento de ${testimonial.name}`}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300 cursor-pointer",
                    isSelected
                      ? "w-7 bg-theme-accent"
                      : "w-2 bg-theme-border hover:bg-theme-accent/50"
                  )}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={rotateRightToLeft}
            aria-label="Ver depoimento à direita"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-theme-border bg-theme-surface/80 text-theme-muted transition-colors hover:border-theme-accent/60 hover:text-theme-accent cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
