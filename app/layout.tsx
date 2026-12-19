import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PointerEffects } from "@/components/effects/pointer-effects";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Só aparece nas anotações do rascunho do hero, então não precisa de preload.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#080b12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body>
        {/* Sem JavaScript, os blocos animados aparecem normalmente. */}
        <noscript>
          <style>{`[data-reveal],[data-logo-cut],.after-words{opacity:1!important;transform:none!important;clip-path:none!important;translate:none!important}.words span span{translate:none!important}`}</style>
        </noscript>
        <a
          href="#conteudo"
          className="fixed top-3 left-3 z-60 -translate-y-24 rounded-[4px] bg-paper px-4 py-2.5 font-medium text-ink focus:translate-y-0"
        >
          Pular para o conteúdo
        </a>
        <Navbar />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <PointerEffects />
      </body>
    </html>
  );
}
