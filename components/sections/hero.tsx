import { ArrowDown } from "lucide-react";
import { LightTrails } from "@/components/effects/light-trails";
import { FinalScene } from "@/components/hero/final-scene";
import { HeroStage } from "@/components/hero/hero-stage";
import { SketchScene } from "@/components/hero/sketch-scene";
import { ButtonLink } from "@/components/ui/button";
import { Words } from "@/components/ui/words";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-40 h-[52rem] bg-[radial-gradient(50%_50%_at_68%_48%,rgb(8_123_255/0.24),transparent)]"
      />
      <LightTrails className="absolute inset-0 size-full mask-[linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="shell relative">
        <div className="relative z-10 grid gap-x-12 gap-y-7 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-y-9">
          <h1 id="hero-title" className="text-hero text-balance">
            <Words>Transformamos ideias em soluções digitais.</Words>
          </h1>
          <p
            className="rise max-w-xl text-lg leading-relaxed text-mist text-pretty lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-end"
            style={{ "--delay": "350ms" } as React.CSSProperties}
          >
            Desenvolvemos sites e sistemas personalizados que ajudam empresas a crescer, fortalecer
            sua presença digital e otimizar seus processos.
          </p>
          <div
            className="rise flex flex-wrap gap-x-2 gap-y-3"
            style={{ "--delay": "450ms" } as React.CSSProperties}
          >
            <ButtonLink href="/#contato">Solicitar orçamento</ButtonLink>
            <ButtonLink href="/#servicos" variant="quiet" icon={ArrowDown}>
              Conhecer serviços
            </ButtonLink>
          </div>
        </div>

        {/* Ilustração: o mesmo projeto no rascunho e pronto, divididos pelo corte do logo. */}
        <div
          aria-hidden="true"
          className="rise mt-12 select-none max-sm:-mr-5 max-sm:flex max-sm:justify-end lg:mt-14"
          style={{ "--delay": "300ms" } as React.CSSProperties}
        >
          <div className="max-sm:w-[150vw] max-sm:shrink-0">
            <HeroStage sketch={<SketchScene />} final={<FinalScene />} />
          </div>
        </div>
      </div>
    </section>
  );
}
