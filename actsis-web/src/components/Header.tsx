"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { HeaderMobileNav } from "./HeaderMobileNav";

const HEADER_HEIGHT_PX = 80;

export function Header() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isScrolledToHeroText, setIsScrolledToHeroText] = useState<boolean>(false);

  useEffect(() => {
    const updateHeaderState = () => {
      const heroHeadline = document.getElementById("hero-headline");
      if (heroHeadline) {
        const { top } = heroHeadline.getBoundingClientRect();
        setIsScrolledToHeroText(top <= HEADER_HEIGHT_PX);
      } else {
        setIsScrolledToHeroText(window.scrollY > 20);
      }
    };

    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", updateHeaderState, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateHeaderState);
      window.removeEventListener("resize", updateHeaderState);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    if (window.location.pathname === "/") {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const showSolidBackground = isScrolledToHeroText || isOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full border-b ${
        isOpen ? "" : "transition-all duration-300"
      } ${
        showSolidBackground
          ? "bg-theme-bg/90 backdrop-blur-md border-theme-border/40"
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 w-full max-w-[1680px] items-center justify-between px-6 sm:px-10 lg:px-[5vw] xl:px-[6vw]">
        {/* Barra Mobile (Logo na esquerda, hambúrguer na direita) */}
        <div className="flex w-full items-center justify-between lg:hidden">
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2"
            aria-label="Act Sistemas - Voltar ao início"
          >
            <Image
              src="/images/logo-golden.webp"
              alt="Act Sistemas"
              width={260}
              height={72}
              priority
              className="h-10 w-auto object-contain"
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

        {/* Barra Desktop Proporcional à Largura da Tela (Logo à esquerda, Links ao centro, CTA à direita) */}
        <div className="hidden w-full lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-8">
          {/* Logo Actsis */}
          <Link
            href="/"
            onClick={handleLogoClick}
            className="flex items-center justify-self-start shrink-0"
            aria-label="Act Sistemas - Voltar ao início"
          >
            <Image
              src="/images/logo-golden.webp"
              alt="Act Sistemas"
              width={260}
              height={72}
              priority
              className="h-11 xl:h-12 w-auto object-contain"
            />
          </Link>

          {/* Links Centrais com espaçamento proporcional à viewport */}
          <nav
            className="flex items-center justify-self-center gap-[clamp(1.75rem,3.2vw,4rem)] text-[13.5px] xl:text-sm font-light tracking-wide text-theme-text/90"
            aria-label="Navegação Principal"
          >
            {/* 1. Serviços */}
            <Link href="/#servicos" className="transition-colors hover:text-theme-accent">
              Serviços
            </Link>

            {/* 2. Sobre Nós */}
            <Link href="/#sobre" className="transition-colors hover:text-theme-accent">
              Sobre Nós
            </Link>

            {/* 4. Depoimentos */}
            <Link href="/#depoimentos" className="transition-colors hover:text-theme-accent">
              Depoimentos
            </Link>

            {/* 5. Contatos */}
            <Link href="/#contato" className="transition-colors hover:text-theme-accent">
              Contatos
            </Link>
          </nav>

          {/* Botão CTA Desktop */}
          <div className="flex items-center justify-self-end shrink-0">
            <Link
              href="/#contato"
              className="rounded-full bg-theme-accent px-5 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-theme-cta-text shadow-md shadow-theme-accent/20 transition-all hover:bg-theme-hover hover:scale-105 active:scale-95"
            >
              Entre em Contato
            </Link>
          </div>
        </div>
      </div>

      {/* Menu Mobile */}
      <HeaderMobileNav isOpen={isOpen} onClose={closeMenu} />
    </header>
  );
}

export default Header;
