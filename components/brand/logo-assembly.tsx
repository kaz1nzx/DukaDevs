"use client";

import Image from "next/image";
import {
  domAnimation,
  LazyMotion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import arc from "@/public/brand/logo-arco.png";
import cut from "@/public/brand/logo-corte.png";

/**
 * O símbolo oficial se encaixa conforme a rolagem: a faixa azul desliza pela
 * própria diagonal até a posição original. As duas camadas são recortes do
 * mesmo arquivo, com o mesmo tamanho, então o resultado final é o logo exato.
 */
export function LogoAssembly() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 0.58"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });

  // Deslocamento em % do próprio tamanho (915 x 446), mantendo o ângulo da faixa.
  const x = useTransform(progress, [0.25, 1], ["-38%", "0%"]);
  const y = useTransform(progress, [0.25, 1], ["73.75%", "0%"]);
  const opacity = useTransform(progress, [0.25, 0.7], [0, 1]);

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={ref} role="img" aria-label="Símbolo da Duka Devs" className="relative">
        <Image src={arc} alt="" sizes="(min-width: 64rem) 36rem, 90vw" quality={95} className="h-auto w-full" />
        <m.div
          data-logo-cut=""
          className="absolute inset-0"
          style={reducedMotion ? undefined : { x, y, opacity }}
        >
          <Image src={cut} alt="" sizes="(min-width: 64rem) 36rem, 90vw" quality={95} className="h-auto w-full" />
        </m.div>
        <div aria-hidden="true" className="logo-sheen absolute inset-0 overflow-hidden">
          <div className="absolute inset-0" />
        </div>
      </div>
    </LazyMotion>
  );
}
