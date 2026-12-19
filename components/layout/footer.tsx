import { cacheLife } from "next/cache";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { services } from "@/content/services";
import { navigation, site } from "@/content/site";
import { whatsAppUrl } from "@/lib/whatsapp";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "inline-block py-1.5 text-mist transition-colors hover:text-paper";

function Column({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-3">{children}</ul>
    </div>
  );
}

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

export function Footer() {
  const whatsapp = whatsAppUrl();
  const social = site.social.filter((network) => network.url);

  return (
    <footer className="overflow-hidden border-t border-line">
      <div className="shell grid gap-x-8 gap-y-12 pt-16 pb-14 sm:grid-cols-3 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-xs leading-relaxed text-mist">{site.footerDescription}</p>
          {social.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-x-6" aria-label="Redes sociais">
              {social.map((network) => (
                <li key={network.name}>
                  <External href={network.url}>{network.name}</External>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Column title="Navegação">
          {navigation.map((item) => (
            <li key={item.id}>
              <Link href={`/#${item.id}`} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </Column>

        <Column title="Serviços">
          {services.map((service) => (
            <li key={service.id}>
              <Link href="/#servicos" className={linkClass}>
                {service.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/#precos" className={linkClass}>
              Preços
            </Link>
          </li>
        </Column>

        <Column title="Contato">
          <li>
            <Link href="/#contato" className={linkClass}>
              Solicitar orçamento
            </Link>
          </li>
          {whatsapp && (
            <li>
              <External href={whatsapp}>WhatsApp</External>
            </li>
          )}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
          )}
        </Column>
      </div>
      <div className="shell">
        <p className="border-t border-line py-7 text-sm text-haze">
          © <CurrentYear /> {site.name}. Todos os direitos reservados.
        </p>
      </div>
      <p
        aria-hidden="true"
        className="footer-name mx-auto -mb-[0.2em] max-w-[96rem] text-center text-[min(20.5vw,19.5rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap select-none"
      >
        {site.name}
      </p>
    </footer>
  );
}
