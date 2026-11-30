"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Workflow,
  AppWindow,
  TrendingUp,
  Cloud,
  Maximize2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { ServiceItem, ServiceIconName } from "@/lib/content";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<ServiceIconName, LucideIcon> = {
  Layers,
  Workflow,
  AppWindow,
  TrendingUp,
  Cloud,
};

interface ServiceCardProps {
  readonly service: ServiceItem;
  readonly isActive: boolean;
  readonly isAutoPlaying: boolean;
  readonly autoRotateMs: number;
  readonly onHover: () => void;
  readonly onSelect: () => void;
}

export function ServiceCard({
  service,
  isActive,
  isAutoPlaying,
  autoRotateMs,
  onHover,
  onSelect,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon];

  return (
    <article
      role="button"
      tabIndex={isActive ? -1 : 0}
      aria-expanded={isActive}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          onHover();
        }
      }}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (!isActive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        "relative flex flex-col justify-between rounded-2xl bg-theme-surface p-6 sm:p-7 lg:p-8 min-w-0 overflow-hidden transition-[flex,border-color,box-shadow] delay-75 duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] select-none lg:h-[360px]",
        isActive
          ? "border border-theme-accent/60 shadow-lg shadow-theme-accent/5 lg:flex-[2.4]"
          : "border border-theme-border hover:border-theme-accent/50 cursor-pointer lg:flex-1"
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isActive ? (
          <motion.div
            key="active"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.24, delay: 0.16, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.12, ease: "easeIn" },
            }}
            className="flex h-full flex-col justify-between min-w-0"
          >
            <div className="flex flex-col min-w-0">
              <div className="flex items-center justify-between">
                <Icon className="w-8 h-8 text-theme-accent" strokeWidth={1.75} />
              </div>

              <h3 className="mt-5 sm:mt-6 font-bold text-xl md:text-2xl text-theme-accent">
                {service.shortTitle}
              </h3>

              <p className="mt-3 text-sm sm:text-base font-light text-theme-muted leading-relaxed">
                {service.description}
              </p>
            </div>

            <div className="mt-6 pt-2">
              <Link
                href="#contato"
                onClick={(e) => {
                  e.stopPropagation();
                  window.dispatchEvent(
                    new CustomEvent("select-service", {
                      detail: { service: service.shortTitle },
                    })
                  );
                  const contactSection = document.getElementById("contato");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-theme-accent hover:text-theme-hover transition-colors group"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="inactive"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.24, delay: 0.16, ease: "easeOut" },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.12, ease: "easeIn" },
            }}
            className="flex h-full flex-col justify-between min-w-0"
          >
            <div className="flex flex-col min-w-0">
              <div className="flex items-center justify-between">
                <Icon className="w-8 h-8 text-theme-accent" strokeWidth={1.75} />
              </div>

              <h3 className="mt-5 sm:mt-6 font-bold text-base lg:text-lg text-theme-text">
                {service.shortTitle}
              </h3>

              <p className="sr-only">{service.description}</p>
            </div>

            <div className="mt-6 pt-2">
              <div className="flex items-center">
                <Maximize2 className="w-4 h-4 text-theme-accent" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barra sutil de progresso da rotação automática */}
      {isActive && isAutoPlaying && (
        <motion.div
          key={`progress-${service.slug}`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: autoRotateMs / 1000, ease: "linear" }}
          style={{ transformOrigin: "left" }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-theme-accent/70"
          aria-hidden="true"
        />
      )}
    </article>
  );
}

export default ServiceCard;
