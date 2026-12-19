import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import mark from "@/public/brand/logo.png";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects, type Project } from "@/content/projects";
import { cx } from "@/lib/cx";

/** Capa usada enquanto o projeto não tem imagem cadastrada. */
function Placeholder() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-raised">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(136.59deg,transparent_38%,rgb(8_123_255/0.2)_38%,rgb(8_123_255/0.2)_56%,transparent_56%,transparent_58%,rgb(0_168_255/0.2)_58%,rgb(0_168_255/0.2)_66%,transparent_66%)] transition-transform duration-900 ease-cut group-hover:translate-x-[4%]"
      />
      <Image src={mark} alt="" sizes="160px" className="relative h-auto w-28 sm:w-32" />
    </div>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <article
      data-glow=""
      data-tilt=""
      className={cx(
        "glow glow-edge tilt group relative grid h-full overflow-hidden rounded-md border border-line bg-panel transition-colors duration-300 hover:border-line-strong",
        wide ? "lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]" : "grid-rows-[auto_1fr]",
      )}
    >
      <div className={cx("relative aspect-16/10 overflow-hidden", wide && "lg:aspect-auto lg:min-h-[28rem]")}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `Tela do projeto ${project.name}`}
            fill
            sizes={wide ? "(min-width: 64rem) 50rem, 100vw" : "(min-width: 48rem) 38rem, 100vw"}
            className="zoom-in object-cover object-top"
          />
        ) : (
          <Placeholder />
        )}
      </div>
      <div className={cx("flex flex-col items-start p-7 sm:p-8", wide && "lg:justify-end lg:p-10")}>
        <p className="text-sm text-signal">{project.category}</p>
        <h3
          className={cx(
            "mt-2 font-semibold tracking-[-0.025em] text-balance",
            wide ? "text-3xl lg:text-4xl" : "text-2xl",
          )}
        >
          {project.name}
        </h3>
        <p className="mt-3 leading-relaxed text-mist text-pretty">{project.description}</p>
        <div className={cx("pt-7", !wide && "mt-auto")}>
          {project.url ? (
            <ButtonLink href={project.url} variant="quiet" size="sm" icon={ArrowUpRight}>
              Visualizar projeto
            </ButtonLink>
          ) : (
            <p className="flex h-10 items-center text-sm text-haze">Ainda não publicado</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  if (projects.length === 0) return null;
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="border-t border-line bg-[#0a0e17] py-24 lg:py-36">
      <div className="shell">
        <SectionHeading id="projetos-titulo" title="Projetos desenvolvidos pela Duka Devs" />
        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16">
          {projects.map((project, index) => {
            // O primeiro é o destaque. Se sobrar um sozinho na última linha, ele também ocupa tudo.
            const orphan = index === projects.length - 1 && index % 2 === 1;
            const wide = index === 0 || orphan;
            return (
              <li key={`${project.name}-${index}`} className={cx(wide && "md:col-span-2")}>
                <Reveal
                  variant="cut"
                  className="h-full"
                  delay={!wide && index % 2 === 0 ? 0.12 : 0}
                >
                  <ProjectCard project={project} wide={wide} />
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
