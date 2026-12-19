"use client";

import { useEffect } from "react";

/**
 * Efeitos ligados ao cursor, com um único listener para a página inteira:
 * - [data-glow]: guarda a posição do cursor em --mx/--my (luz que o acompanha)
 * - [data-tilt]: inclina o card em --rx/--ry
 * - [data-play]: no toque, onde não existe hover, a ilustração anima ao chegar no meio da tela
 */
export function PointerEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!window.matchMedia("(hover: hover)").matches) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            entry.target.toggleAttribute("data-playing", entry.isIntersecting);
          }
        },
        { rootMargin: "-35% 0px -35% 0px" },
      );
      document.querySelectorAll("[data-play]").forEach((element) => observer.observe(element));
      return () => observer.disconnect();
    }

    let tilted: HTMLElement | null = null;
    const reset = () => {
      tilted?.style.setProperty("--rx", "0deg");
      tilted?.style.setProperty("--ry", "0deg");
      tilted = null;
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as Element;
      const glow = target.closest<HTMLElement>("[data-glow]");
      if (glow) {
        const box = glow.getBoundingClientRect();
        glow.style.setProperty("--mx", `${event.clientX - box.left}px`);
        glow.style.setProperty("--my", `${event.clientY - box.top}px`);
      }

      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilted && tilted !== tilt) reset();
      if (tilt) {
        tilted = tilt;
        // O elemento de fora não gira, então a medida fica estável.
        const box = tilt.parentElement!.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        tilt.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
        tilt.style.setProperty("--ry", `${(x * 4).toFixed(2)}deg`);
      }
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, []);

  return null;
}
