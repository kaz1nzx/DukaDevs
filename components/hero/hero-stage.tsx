"use client";

import {
  domAnimation,
  LazyMotion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, type ReactNode } from "react";

/** Posição de descanso do corte (mesmo valor de --rest em globals.css). */
const REST = 32;
/** Metade do avanço da diagonal, em % da largura (veja --half em globals.css). */
const HALF = 1.057 * 25;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/**
 * Sobrepõe rascunho e interface pronta, separados pelo corte do logo.
 * Com mouse, o corte segue o cursor. No toque, ele avança com a rolagem.
 */
export function HeroStage({ sketch, final }: { sketch: ReactNode; final: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const spring = { stiffness: 70, damping: 20, mass: 0.9 };
  const target = useMotionValue(REST);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rest = useSpring(target, spring);
  const px = useSpring(pointerX, spring);
  const py = useSpring(pointerY, spring);

  // O palco começa deitado para trás e endireita conforme a página rola.
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 420], [10, 0]);
  const rotateX = useTransform(() => lift.get() - py.get() * 2);
  const rotateY = useTransform(() => px.get() * 2.5);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scrollCut = useTransform(scrollYProgress, [0.25, 0.75], [42, 0]);

  useMotionValueEvent(scrollCut, "change", (value) => {
    if (reducedMotion || window.matchMedia("(hover: hover)").matches) return;
    target.set(value);
  });

  useEffect(() => {
    const element = ref.current;
    const area = element?.closest("section");
    if (!element || !area || reducedMotion) return;

    const release = () => {
      target.set(REST);
      pointerX.set(0);
      pointerY.set(0);
    };

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = element.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width;
      const y = (event.clientY - box.top) / box.height;
      if (y < 0 || y > 1) return release();
      target.set(clamp(x * 100 - HALF * (1 - 2 * y), -20, 120));
      pointerX.set(clamp(x * 2 - 1, -1, 1));
      pointerY.set(clamp(y * 2 - 1, -1, 1));
    };

    area.addEventListener("pointermove", follow);
    area.addEventListener("pointerleave", release);
    return () => {
      area.removeEventListener("pointermove", follow);
      area.removeEventListener("pointerleave", release);
    };
  }, [pointerX, pointerY, reducedMotion, target]);

  return (
    <LazyMotion features={domAnimation} strict>
      <m.div
        ref={ref}
        className="stage relative"
        style={
          {
            "--rest": rest,
            "--px": px,
            "--py": py,
            ...(!reducedMotion && { rotateX, rotateY, transformPerspective: 1500, originY: 0 }),
          } as Record<string, unknown>
        }
      >
        <div className="stage-edge pointer-events-none absolute inset-0 -z-10">
          <div className="stage-beam absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="stage-sketch">{sketch}</div>
        <div className="stage-final absolute inset-0">{final}</div>
        <div className="stage-edge pointer-events-none absolute inset-0">
          <div className="absolute top-1/2 left-0 w-0.5 -translate-x-1/2 -translate-y-1/2 bg-linear-to-b from-transparent via-signal via-25% to-transparent shadow-[0_0_28px_2px_rgb(0_168_255/0.45)]" />
        </div>
      </m.div>
    </LazyMotion>
  );
}
