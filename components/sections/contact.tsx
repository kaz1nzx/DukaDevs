import { QuoteForm } from "@/components/sections/quote-form";
import { InView } from "@/components/ui/in-view";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { Words } from "@/components/ui/words";
import { site } from "@/content/site";
import { isEmailConfigured } from "@/lib/send-quote";
import { whatsAppUrl } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-titulo" className="pb-24 lg:pb-36">
      <div className="shell">
        <Reveal>
          <div className="grid overflow-hidden rounded-md lg:min-h-[44.75rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="relative flex flex-col items-start overflow-hidden bg-electric-deep p-7 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="slide-cut absolute -bottom-px -left-36 hidden w-[60rem] [--slash-h:14rem] lg:flex"
              >
                <div className="slash w-[30rem] bg-signal/45" />
                <div className="slash slash-next w-[24rem] bg-signal/45" />
              </div>
              <InView className="relative">
                <h2 id="contato-titulo" className="text-title text-balance">
                  <Words>Conte o que você quer construir</Words>
                </h2>
              </InView>
              <p className="relative mt-5 max-w-md text-lg leading-relaxed text-pretty">
                Preencha o formulário com o que já sabe sobre o projeto. Com isso, montamos o seu
                orçamento.
              </p>
              <div className="relative mt-8 flex flex-col items-start gap-5 lg:mt-10">
                {whatsAppUrl() && <p>Prefere conversar? Chame no WhatsApp.</p>}
                <WhatsAppButton />
                {site.email && (
                  <a
                    href={`mailto:${site.email}`}
                    className="underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {site.email}
                  </a>
                )}
              </div>
            </div>
            <div
              data-glow=""
              className="glow relative overflow-hidden border border-line-strong bg-panel p-6 max-lg:border-t-0 sm:p-10 lg:border-l-0 lg:p-12"
            >
              <QuoteForm viaWhatsApp={!isEmailConfigured() && whatsAppUrl() !== null} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
