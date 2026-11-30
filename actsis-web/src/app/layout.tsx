import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { fontVariables } from "@/lib/fonts";
import { SERVICES } from "@/lib/content";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContinuousBackground } from "@/components/ContinuousBackground";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://actsis.com.br"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo-triangle-icon2.png",
    shortcut: "/images/logo-triangle-icon2.png",
    apple: "/images/logo-triangle-icon2.png",
  },
  title: {
    default: "Act Sistemas | Consultoria ERP TOTVS® Protheus e Integrações",
    template: "%s | Act Sistemas",
  },
  description:
    "Consultoria especializada em ERP TOTVS® Protheus, Integrações via API, Fábrica de Software e Dashboards Power BI para médias e grandes empresas.",
  keywords: [
    "TOTVS",
    "Protheus",
    "Consultoria Protheus",
    "Integração ERP",
    "Power BI",
    "Fábrica de Software",
    "Act Sistemas",
    "ADVPL",
    "TLPP",
  ],
  authors: [{ name: "Act Sistemas" }],
  creator: "Act Sistemas",
  publisher: "Act Sistemas",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://actsis.com.br",
    title: "Act Sistemas | Consultoria ERP TOTVS® Protheus e Integrações",
    description:
      "Consultoria especializada em ERP TOTVS® Protheus, Integrações via API, Fábrica de Software e Dashboards Power BI.",
    siteName: "Act Sistemas",
    images: [
      {
        url: "https://actsis.com.br/images/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Act Sistemas | Consultoria ERP TOTVS® Protheus e Integrações",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Act Sistemas | Consultoria ERP TOTVS® Protheus",
    description:
      "Consultoria especializada em ERP TOTVS® Protheus, Integrações via API e Dashboards em Power BI.",
    images: ["https://actsis.com.br/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Act Sistemas",
  url: "https://actsis.com.br",
  logo: "https://actsis.com.br/images/logo-golden.png",
  description:
    "Consultoria especializada em ERP TOTVS® Protheus, Integrações via API, Fábrica de Software e Dashboards Power BI.",
  sameAs: [
    "https://www.linkedin.com/company/actual-sistema",
    "https://www.instagram.com/actual_sistemas/",
    "https://www.facebook.com/profile.php?id=100085422735171",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-15-99999-9999",
    contactType: "sales",
    areaServed: "BR",
    availableLanguage: ["Portuguese"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de Consultoria e Tecnologia ERP",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.shortTitle,
        description: service.description,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${fontVariables} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans bg-theme-bg text-theme-text selection:bg-theme-accent/30 selection:text-theme-text"
      >
        {/* Fundo Contínuo Fixo com a Imagem Triangle (Triângulo Roxo) */}
        <ContinuousBackground />
        <Header />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
