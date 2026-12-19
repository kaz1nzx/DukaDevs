import { Check } from "lucide-react";
import { SystemPayment } from "@/components/sections/system-payment";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { landingPagePlan, systemPlan } from "@/content/pricing";
import { cx } from "@/lib/cx";
import { splitBRL } from "@/lib/format";

function Price({ amount, className }: { amount: number; className?: string }) {
  const { integer, cents } = splitBRL(amount);
  return (
    <p className={cx("flex items-start font-semibold", className)}>
      <span className="mt-[0.35em] mr-[0.4em] text-[0.36em] leading-none tracking-normal">R$</span>
      <span className="leading-[0.95] tracking-[-0.04em]">{integer}</span>
      <span className="mt-[0.35em] ml-[0.2em] text-[0.36em] leading-none tracking-normal">
        ,{cents}
      </span>
    </p>
  );
}

export function Pricing() {
  return (
    <section id="precos" aria-labelledby="precos-titulo" className="pb-24 lg:pb-36">
      <div className="shell">
        <SectionHeading id="precos-titulo" title="Quanto custa">
          A landing page tem preço definido. O sistema parte de um investimento inicial, à vista ou
          parcelado, e recebe um orçamento personalizado.
        </SectionHeading>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <article className="relative flex h-full flex-col overflow-hidden rounded-md bg-paper p-7 text-ink sm:p-10">
              <div
                aria-hidden="true"
                className="slide-cut absolute -top-px right-6 flex [--slash-h:1.75rem] sm:right-10 sm:[--slash-h:4.5rem]"
              >
                <div className="slash w-20 bg-linear-to-tr from-electric to-signal sm:w-40" />
                <div className="slash slash-next w-12 bg-signal sm:w-28" />
              </div>

              <h3 className="text-2xl font-semibold tracking-[-0.025em]">{landingPagePlan.title}</h3>
              <Price
                amount={landingPagePlan.amount}
                className="mt-12 text-[clamp(4rem,21vw,5.5rem)] sm:text-[7.5rem]"
              />
              <p className="mt-6 max-w-lg leading-relaxed text-slate-ink text-pretty">
                {landingPagePlan.description}
              </p>

              <ul className="mt-8 grid gap-x-8 gap-y-3.5 border-t border-ink/10 pt-8 sm:max-lg:grid-cols-2 lg:gap-y-0 lg:pt-0">
                {landingPagePlan.includes.map((item) => (
                  <li key={item} className="flex gap-3 lg:border-b lg:border-ink/10 lg:py-4">
                    <Check
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className="mt-1 size-4 shrink-0 text-electric-deep"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-10">
                <ButtonLink href="/#contato" service="landing-page" className="max-sm:w-full">
                  {landingPagePlan.cta}
                </ButtonLink>
              </div>
            </article>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <article
              data-glow=""
              className="glow glow-edge relative flex h-full flex-col rounded-md border border-line-strong bg-panel p-7 sm:p-10"
            >
              <h3 className="text-2xl font-semibold tracking-[-0.025em]">{systemPlan.title}</h3>
              <p className="mt-12 text-mist">{systemPlan.amountLabel}</p>
              <Price amount={systemPlan.amount} className="mt-3 text-[3.75rem] sm:text-[4.5rem]" />
              <p className="mt-6 leading-relaxed text-mist text-pretty">{systemPlan.description}</p>

              <SystemPayment>
                <div className="mt-8 border-t border-line pt-8">
                  <h4 className="font-semibold">{systemPlan.customQuoteTitle}</h4>
                  <p className="mt-2 leading-relaxed text-mist text-pretty">
                    {systemPlan.customQuote}
                  </p>
                </div>
              </SystemPayment>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
