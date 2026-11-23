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
      className="border-b border-theme-surface bg-theme-bg/95 px-6 pt-3 pb-6 backdrop-blur-md lg:hidden"
    >
      <nav
        className="flex flex-col space-y-2.5 text-sm font-light text-theme-text/90"
        aria-label="Navegação Mobile"
      >
        {/* 1. Serviços */}
        <Link
          href="/#servicos"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Serviços
        </Link>

        {/* 2. Clientes */}
        <Link
          href="/#clientes"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Clientes
        </Link>

        {/* 3. Sobre Nós */}
        <Link
          href="/#sobre"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Sobre Nós
        </Link>

        {/* 4. Depoimentos */}
        <Link
          href="/#depoimentos"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
        >
          Depoimentos
        </Link>

        {/* 5. Contatos */}
        <Link
          href="/#contato"
          onClick={onClose}
          className="px-3 py-2 rounded-md hover:bg-theme-surface"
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
