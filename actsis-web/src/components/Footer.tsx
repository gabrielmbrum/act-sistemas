import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";

function LinkedinIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { readonly className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

interface SocialLinkItem {
  readonly label: string;
  readonly href: string;
  readonly icon: ComponentType<{ className?: string }>;
}

const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    label: "Siga a Act Sistemas no LinkedIn",
    href: "https://www.linkedin.com/company/actual-sistema",
    icon: LinkedinIcon,
  },
  {
    label: "Siga a Act Sistemas no Instagram",
    href: "https://www.instagram.com/actual_sistemas/",
    icon: InstagramIcon,
  },
  {
    label: "Siga a Act Sistemas no Facebook",
    href: "https://www.facebook.com/profile.php?id=100085422735171",
    icon: FacebookIcon,
  },
];

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer
      aria-label="Rodapé do site"
      className="relative w-full border-t border-theme-border bg-theme-bg py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Bloco Superior: Logo + Redes Sociais */}
        <div className="flex flex-col items-center justify-center">
          <Link
            href="/"
            className="inline-block transition-opacity hover:opacity-90"
            aria-label="Act Sistemas - Voltar ao início"
          >
            <Image
              src="/images/logo-golden.webp"
              alt="Act Sistemas"
              width={180}
              height={54}
              className="h-12 w-auto object-contain"
            />
          </Link>

          {/* Redes Sociais */}
          <div className="flex items-center justify-center gap-3 mt-6">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full bg-theme-surface border border-theme-border flex items-center justify-center text-theme-muted hover:text-theme-accent hover:border-theme-accent/60 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Divisor Horizontal */}
        <div className="max-w-6xl mx-auto border-t border-theme-border my-8" />

        {/* Bloco Inferior: Copyright + Links Legais + Nota Legal */}
        <div className="flex flex-col items-center justify-center text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-theme-muted">
            <span>&copy; {CURRENT_YEAR} Act Sistemas</span>
            <span aria-hidden="true" className="text-theme-border">•</span>
            <Link
              href="/politica-de-privacidade"
              className="hover:text-theme-accent underline underline-offset-4 transition-colors"
            >
              Política de Privacidade e LGPD
            </Link>
          </div>

          <p className="text-xs text-theme-muted/75 max-w-3xl mx-auto mt-3 leading-relaxed">
            Esta empresa é independente e não tem vínculo, parceria ou homologação com a TOTVS&reg; S.A. Todas as marcas citadas pertencem aos seus respectivos proprietários.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
