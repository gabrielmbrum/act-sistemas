"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { SERVICES } from "@/lib/content";
import { HeaderMobileNav } from "./HeaderMobileNav";

export interface SubServiceItem {
  readonly label: string;
  readonly href: string;
}

export const SERVICE_ITEMS: readonly SubServiceItem[] = SERVICES.map((service) => ({
  label: service.shortTitle,
  href: "#servicos",
}));

export function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isServicesOpenMobile, setIsServicesOpenMobile] = useState<boolean>(false);

  const closeMenu = () => {
    setIsOpen(false);
    setIsServicesOpenMobile(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-gradient-to-b from-theme-bg/90 via-theme-surface/40 to-transparent backdrop-blur-[2px]">
      <div className="mx-auto flex h-20 items-center justify-between px-6 lg:justify-center lg:px-8">
        {/* Barra Mobile (Logo na esquerda, hambúrguer na direita) */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-2"
            aria-label="Act Sistemas - Voltar ao início"
          >
            <Image
              src="/images/logo-golden.png"
              alt="Act Sistemas"
              width={260}
              height={72}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Fechar navegação" : "Abrir navegação"}
            aria-expanded={isOpen}
            className="rounded-lg p-2 text-theme-muted hover:bg-theme-surface/80 hover:text-theme-text"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Grupo Centralizado Desktop Estilo TOTVS (Logo + Links + CTA) */}
        <div className="hidden lg:flex items-center gap-7 xl:gap-9">
          {/* Logo Actsis */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex items-center shrink-0 pr-1"
            aria-label="Act Sistemas - Voltar ao início"
          >
            <Image
              src="/images/logo-golden.png"
              alt="Act Sistemas"
              width={260}
              height={72}
              priority
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Links Centrais na ordem exata de aparição no site */}
          <nav
            className="flex items-center gap-6 xl:gap-7 text-[12.5px] font-light tracking-normal text-theme-text/90"
            aria-label="Navegação Principal"
          >
            {/* 1. Dropdown Serviços */}
            <div className="relative group/dropdown">
              <button
                type="button"
                className="flex items-center gap-1.5 py-2 transition-colors hover:text-theme-text focus:outline-none"
              >
                <span>Serviços</span>
                <ChevronDown className="h-3 w-3 text-theme-muted transition-transform duration-200 group-hover/dropdown:rotate-180 group-hover/dropdown:text-theme-text" />
              </button>

              <div className="invisible group-hover/dropdown:visible opacity-0 group-hover/dropdown:opacity-100 transition-all duration-200 absolute top-full left-0 mt-0.5 w-72 rounded-xl border border-theme-border bg-theme-surface/95 p-1.5 shadow-2xl backdrop-blur-md">
                {SERVICE_ITEMS.map(({ label, href }) => (
                  <Link
                    key={label}
                    href={href}
                    className="block rounded-lg px-3 py-2 text-[12px] font-light text-theme-text/80 transition-colors hover:bg-theme-surface hover:text-theme-accent"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            {/* 2. Clientes */}
            <Link href="#clientes" className="transition-colors hover:text-theme-text">
              Clientes
            </Link>

            {/* 3. Sobre Nós */}
            <Link href="#sobre" className="transition-colors hover:text-theme-text">
              Sobre Nós
            </Link>

            {/* 4. Depoimentos */}
            <Link href="#depoimentos" className="transition-colors hover:text-theme-text">
              Depoimentos
            </Link>

            {/* 5. Contatos */}
            <Link href="#contato" className="transition-colors hover:text-theme-text">
              Contatos
            </Link>
          </nav>

          {/* Botão CTA Desktop */}
          <div className="flex items-center shrink-0 pl-1">
            <Link
              href="#contato"
              className="rounded-full bg-theme-accent px-4 py-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-theme-cta-text shadow-md shadow-theme-accent/20 transition-all hover:bg-theme-hover hover:scale-105 active:scale-95"
            >
              Entre em Contato
            </Link>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <HeaderMobileNav
        isOpen={isOpen}
        isServicesOpen={isServicesOpenMobile}
        onToggleServices={() => setIsServicesOpenMobile((prev) => !prev)}
        onClose={closeMenu}
        serviceItems={SERVICE_ITEMS}
      />
    </header>
  );
}

export default Header;
