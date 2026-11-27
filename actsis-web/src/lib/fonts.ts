import { Sora, IBM_Plex_Sans } from "next/font/google";

/**
 * Configuração global de fontes do site.
 * Para trocar a tipografia, altere apenas os imports e os construtores abaixo
 * mantendo os nomes das variáveis CSS (`--font-heading-family` e `--font-body-family`).
 */
export const headingFont = Sora({
  variable: "--font-heading-family",
  subsets: ["latin"],
  display: "swap",
});

export const bodyFont = IBM_Plex_Sans({
  variable: "--font-body-family",
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = `${headingFont.variable} ${bodyFont.variable}`;
