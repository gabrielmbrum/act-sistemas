"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Layers,
  RefreshCw,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AnimatedBeam } from "./ui/animated-beam";
import { BorderBeam } from "./ui/border-beam";

interface CycleStep {
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly align: "left" | "right";
  readonly icon: LucideIcon;
}

const CYCLE_STEPS: readonly CycleStep[] = [
  {
    badge: "01",
    title: "Diagnóstico & Mapeamento",
    subtitle: "Entendimento da rotina e gargalos",
    align: "left",
    icon: Compass,
  },
  {
    badge: "02",
    title: "Arquitetura & Customização",
    subtitle: "Solução sob medida no ERP",
    align: "right",
    icon: Layers,
  },
  {
    badge: "03",
    title: "Integração & Go-Live",
    subtitle: "Implantação segura sem parar a operação",
    align: "left",
    icon: Rocket,
  },
  {
    badge: "04",
    title: "Sustentação & Evolução",
    subtitle: "Suporte contínuo e capacitação",
    align: "right",
    icon: RefreshCw,
  },
] as const;

const AUTO_ADVANCE_MS = 3500;

export function EndToEndCycleDiagram() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isPausedByClick, setIsPausedByClick] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const step0Ref = useRef<HTMLButtonElement>(null);
  const step1Ref = useRef<HTMLButtonElement>(null);
  const step2Ref = useRef<HTMLButtonElement>(null);
  const step3Ref = useRef<HTMLButtonElement>(null);

  const stepRefs = [step0Ref, step1Ref, step2Ref, step3Ref] as const;
  const isPaused = isHovered || isPausedByClick;

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % CYCLE_STEPS.length);
    }, AUTO_ADVANCE_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPaused]);

  const handleSelectStep = (index: number) => {
    setActiveStep(index);
    setIsPausedByClick(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPausedByClick(false);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[480px] sm:min-h-[520px] w-full max-w-md flex-col justify-between py-2"
      role="region"
      aria-label="Diagrama interativo do ciclo Atuação Ponta a Ponta"
    >
      {/* Conexões animadas entre as etapas */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step0Ref}
        toRef={step1Ref}
        fromAnchor="bottom"
        toAnchor="top"
        pathType="cubic"
        curvature={10}
        pathColor="#38244f"
        pathOpacity={0.6}
        pathWidth={2}
        gradientStartColor="#f5a000"
        gradientStopColor="#ffb92e"
        duration={3.5}
        delay={0}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step1Ref}
        toRef={step2Ref}
        fromAnchor="bottom"
        toAnchor="top"
        pathType="cubic"
        curvature={10}
        pathColor="#38244f"
        pathOpacity={0.6}
        pathWidth={2}
        gradientStartColor="#f5a000"
        gradientStopColor="#ffb92e"
        duration={3.5}
        delay={0.9}
      />
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step2Ref}
        toRef={step3Ref}
        fromAnchor="bottom"
        toAnchor="top"
        pathType="cubic"
        curvature={10}
        pathColor="#38244f"
        pathOpacity={0.6}
        pathWidth={2}
        gradientStartColor="#f5a000"
        gradientStopColor="#ffb92e"
        duration={3.5}
        delay={1.8}
      />
      {/* Linha sutil de ciclo contínuo Card 04 -> Card 01 pelo contorno lateral esquerdo */}
      <AnimatedBeam
        containerRef={containerRef}
        fromRef={step3Ref}
        toRef={step0Ref}
        fromAnchor="left"
        toAnchor="left"
        pathType="left-loop"
        loopGutterX={14}
        pathColor="#38244f"
        pathOpacity={0.35}
        pathWidth={1.5}
        strokeDasharray="4 4"
        gradientStartColor="#f5a000"
        gradientStopColor="#ffb92e"
        duration={4.5}
        delay={2.6}
      />

      {/* Zig-zag vertical com os 4 cards conectados */}
      <div className="relative z-10 flex flex-1 flex-col justify-between gap-5 pl-6 sm:pl-7">
        {CYCLE_STEPS.map((step, index) => {
          const isActive = activeStep === index;
          const Icon = step.icon;

          return (
            <motion.button
              key={step.badge}
              ref={stepRefs[index]}
              type="button"
              onClick={() => handleSelectStep(index)}
              onMouseEnter={() => setActiveStep(index)}
              aria-pressed={isActive}
              animate={{
                scale: isActive ? 1.02 : 1,
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={cn(
                "group relative w-[84%] sm:w-[82%] cursor-pointer overflow-hidden rounded-2xl border p-3.5 sm:p-4 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-accent",
                step.align === "left" ? "self-start" : "self-end",
                isActive
                  ? "border-theme-accent bg-theme-surface shadow-lg shadow-theme-accent/10"
                  : "border-theme-border bg-theme-bg/90 hover:border-theme-accent/60"
              )}
            >
              {isActive && (
                <BorderBeam
                  size={72}
                  duration={4.5}
                  colorFrom="#f5a000"
                  colorTo="#ffb92e"
                  borderWidth={1.5}
                />
              )}

              <div className="flex items-start gap-3">
                {/* Badge numérico da etapa */}
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors duration-300",
                    isActive
                      ? "bg-theme-accent text-theme-cta-text"
                      : "border border-theme-border bg-theme-surface text-theme-accent group-hover:border-theme-accent/60"
                  )}
                >
                  {step.badge}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold leading-snug text-theme-text">
                      {step.title}
                    </h3>
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors duration-300",
                        isActive
                          ? "text-theme-hover"
                          : "text-theme-muted/70 group-hover:text-theme-accent"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-theme-muted">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default EndToEndCycleDiagram;
