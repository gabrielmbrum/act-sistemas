"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { SubServiceItem } from "./Header";

interface HeaderMobileNavProps {
  readonly isOpen: boolean;
  readonly isServicesOpen: boolean;
  readonly onToggleServices: () => void;
  readonly onClose: () => void;
  readonly serviceItems: readonly SubServiceItem[];
}

export function HeaderMobileNav({
  isOpen,
  isServicesOpen,
  onToggleServices,
  onClose,
  serviceItems,
}: HeaderMobileNavProps) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav"
      className="border-b border-theme-surface bg-theme-bg/95 px-6 pt-3 pb-6 backdrop-blur-md lg:hidden"
    >
      <nav
        className="flex flex-col space-y-2.5 text-sm font-light text-theme-text/90"
        aria-label="Navegação Mobile"
      >
        {/* 1. Serviços com Submenu */}
        <div>
          <button
            type="button"
            onClick={onToggleServices}
            className="flex w-full items-center justify-between px-3 py-2 rounded-md hover:bg-theme-surface text-left"
          >
            <span>Serviços</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                isServicesOpen ? "rotate-180 text-theme-accent" : "text-theme-muted"
              }`}
            />
          </button>

          {isServicesOpen && (
            <div className="ml-4 mt-1 flex flex-col space-y-1.5 border-l border-theme-surface pl-3">
              {serviceItems.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={onClose}
                  className="py-1 text-xs text-theme-text/80 hover:text-theme-accent"
                >
                  {label}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* 2. Clientes */}
        <Link
          href="#clientes"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Clientes
        </Link>

        {/* 3. Sobre Nós */}
        <Link
          href="#sobre"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Sobre Nós
        </Link>

        {/* 4. Depoimentos */}
        <Link
          href="#depoimentos"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Depoimentos
        </Link>

        {/* 5. Contatos */}
        <Link
          href="#contato"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Contatos
        </Link>

        {/* Botão CTA Mobile */}
        <div className="pt-2">
          <Link
            href="#contato"
            onClick={onClose}
            className="flex w-full items-center justify-center rounded-full bg-theme-accent px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-theme-cta-text shadow-md transition-all hover:bg-theme-hover"
          >
            Entre em Contato
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default HeaderMobileNav;
