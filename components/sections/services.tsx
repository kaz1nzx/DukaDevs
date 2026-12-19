import { AppWindow, LayoutTemplate, Workflow, type LucideIcon } from "lucide-react";
import { ServiceArt } from "@/components/sections/service-art";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import type { ServiceType } from "@/lib/quote";

const icons: Partial<Record<ServiceType, LucideIcon>> = {
  "landing-page": LayoutTemplate,
  sistema: AppWindow,
  "solucao-digital": Workflow,
};

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="py-24 lg:py-36">
      <div className="shell">
        <SectionHeading id="servicos-titulo" title="O que desenvolvemos para a sua empresa" />

        <ul className="mt-12 border-b border-line lg:mt-16">
          {services.map((service) => {
            const Icon = icons[service.id] ?? LayoutTemplate;
            return (
              <li key={service.id}>
                <Reveal>
                  <article data-glow="" data-play="" className="wipe glow group relative border-t border-line">
                    <div className="relative grid lg:min-h-[17.5rem] lg:grid-cols-[minmax(0,1fr)_30rem]">
                      <div className="flex flex-col gap-5 py-9 sm:flex-row sm:gap-7 lg:py-11 lg:pl-8">
                        <Icon
                          aria-hidden="true"
                          strokeWidth={1.5}
                          className="mt-0.5 size-8 shrink-0 text-signal"
                        />
                        <div>
                          <h3 className="text-2xl font-semibold tracking-[-0.025em] lg:text-[1.75rem]">
                            {service.title}
                          </h3>
                          <p className="mt-3 max-w-md leading-relaxed text-mist text-pretty">
                            {service.description}
                          </p>
                          <ButtonLink
                            href="/#contato"
                            service={service.id}
                            variant="quiet"
                            size="sm"
                            className="mt-6"
                          >
                            {service.cta}
                          </ButtonLink>
                        </div>
                      </div>
                      <Reveal variant="cut" delay={0.15} className="h-52 sm:h-64 lg:h-auto">
                        <div className="cut-left h-full">
                          <ServiceArt id={service.id} />
                        </div>
                      </Reveal>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
