"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import type { ReactNode } from "react";

const variants = {
  /** Sobe e aparece. */
  rise: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0 }, duration: 0.8 },
  /**
   * Revelado pela diagonal do logo. A folga de 5% evita cortar sombras e foco no fim.
   * No começo o recorte é uma linha (não desenha nada) que encosta 2% no bloco: sem esse
   * contato, o navegador só baixaria as imagens "lazy" de dentro com o bloco já abrindo.
   */
  cut: {
    from: { clipPath: "polygon(2% -5%, 2% -5%, -75% 105%, -75% 105%)" },
    to: { clipPath: "polygon(-5% -5%, 175% -5%, 105% 105%, -75% 105%)" },
    duration: 1.2,
  },
};

/**
 * Entrada quando o bloco aparece na tela. Acontece uma vez só.
 *
 * Quem é observado é o elemento de fora, que nunca muda. Se o recorte ficasse nele,
 * o navegador o consideraria fora da tela (área visível zero) e nada apareceria.
 */
export function Reveal({
  children,
  variant = "rise",
  delay = 0,
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof variants;
  delay?: number;
  className?: string;
}) {
  const { from, to, duration } = variants[variant];
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className={className}
          initial="from"
          whileInView="to"
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        >
          <m.div
            data-reveal=""
            className="h-full"
            variants={{
              from,
              to: { ...to, transition: { duration, delay, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {children}
          </m.div>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}
