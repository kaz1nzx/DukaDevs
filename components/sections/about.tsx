import { LogoAssembly } from "@/components/brand/logo-assembly";
import { LightTrails } from "@/components/effects/light-trails";
import { InView } from "@/components/ui/in-view";
import { Words } from "@/components/ui/words";
import { about } from "@/content/about";

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden py-28 lg:py-44">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-full bg-[radial-gradient(45%_55%_at_26%_50%,rgb(8_123_255/0.2),transparent)]"
      />
      <LightTrails
        count={12}
        className="absolute inset-0 size-full mask-[linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      />
      <div className="shell relative grid items-center gap-x-20 gap-y-14 lg:grid-cols-2">
        <div className="max-w-xl max-lg:w-4/5">
          <LogoAssembly />
        </div>
        <InView>
          <h2 id="sobre-titulo" className="text-title text-balance">
            <Words>{about.title}</Words>
          </h2>
          <p className="after-words mt-7 max-w-xl text-lg leading-[1.75] text-mist text-pretty">{about.text}</p>
        </InView>
      </div>
    </section>
  );
}
