"use client";

import Link from "next/link";

interface HeaderMobileNavProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export function HeaderMobileNav({
  isOpen,
  onClose,
}: HeaderMobileNavProps) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav"
      className="border-t border-theme-border/40 px-6 pt-3 pb-6 lg:hidden"
    >
      <nav
        className="flex flex-col space-y-2.5 text-sm font-light text-theme-text/90"
        aria-label="Navegação Mobile"
      >
        {/* 1. Serviços */}
        <Link
          href="/#servicos"
          onClick={onClose}
          className="px-3 py-2 rounded-md transition-colors hover:bg-theme-surface hover:text-theme-accent"
        >
          Serviços
        </Link>

        {/* 2. Sobre Nós */}
        <Link
          href="/#sobre"
          onClick={onClose}
          className="px-3 py-2 rounded-md transition-colors hover:bg-theme-surface hover:text-theme-accent"
        >
          Sobre Nós
        </Link>

        {/* 4. Depoimentos */}
        <Link
          href="/#depoimentos"
          onClick={onClose}
          className="px-3 py-2 rounded-md transition-colors hover:bg-theme-surface hover:text-theme-accent"
        >
          Depoimentos
        </Link>

        {/* 5. Contatos */}
        <Link
          href="/#contato"
          onClick={onClose}
          className="px-3 py-2 rounded-md transition-colors hover:bg-theme-surface hover:text-theme-accent"
        >
          Contatos
        </Link>

        {/* Botão CTA Mobile */}
        <div className="pt-2">
          <Link
            href="/#contato"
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
