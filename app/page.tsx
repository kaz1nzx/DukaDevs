import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Pricing } from "@/components/sections/pricing";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Ticker } from "@/components/sections/ticker";
import { landingPagePlan } from "@/content/pricing";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const social = site.social.map((network) => network.url).filter(Boolean);

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo.png`,
  description: site.description,
  ...(site.email && { email: site.email }),
  ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
  ...(social.length > 0 && { sameAs: social }),
  makesOffer: services.map((service) => ({
    "@type": "Offer",
    ...(service.id === "landing-page" && {
      price: landingPagePlan.amount,
      priceCurrency: "BRL",
    }),
    itemOffered: {
      "@type": "Service",
      name: service.title,
      description: service.description,
    },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Ticker />
      <Services />
      <Pricing />
      <Projects />
      <About />
      <Contact />
    </>
  );
}
