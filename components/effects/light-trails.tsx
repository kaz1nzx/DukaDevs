"use client";

import { useEffect, useRef } from "react";

/** Direção da diagonal do logo (278 na horizontal para 263 na vertical), já normalizada. */
const DX = 278 / Math.hypot(278, 263);
const DY = -263 / Math.hypot(278, 263);

type Trail = { offset: number; position: number; speed: number; length: number; alpha: number };

/** Rastros de luz que correm na diagonal do logo. Param fora da tela. */
export function LightTrails({ count = 16, className }: { count?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let reach = 0;
    let frame = 0;
    let last = 0;
    const random = (min: number, max: number) => min + Math.random() * (max - min);

    const create = (anywhere: boolean): Trail => {
      const length = random(140, 420);
      return {
        offset: random(0, 1),
        position: anywhere ? random(0, 1) * reach : -length,
        speed: random(90, 320),
        length,
        alpha: random(0.12, 0.5),
      };
    };
    let trails: Trail[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 1.5);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      reach = height / -DY;
      trails = Array.from({ length: width < 640 ? Math.ceil(count / 2) : count }, () => create(true));
    };

    const draw = (now: number) => {
      const elapsed = Math.min((now - last) / 1000, 0.05);
      last = now;
      context.clearRect(0, 0, width, height);
      const lean = reach * DX;
      trails.forEach((trail, index) => {
        trail.position += trail.speed * elapsed;
        if (trail.position - trail.length > reach) trails[index] = trail = create(false);
        // Cada rastro sai da base e sobe para a direita.
        const baseX = trail.offset * (width + lean) - lean;
        const headX = baseX + DX * trail.position;
        const headY = height + DY * trail.position;
        const tailX = headX - DX * trail.length;
        const tailY = headY - DY * trail.length;
        const stroke = context.createLinearGradient(tailX, tailY, headX, headY);
        stroke.addColorStop(0, "rgb(8 123 255 / 0)");
        stroke.addColorStop(1, `rgb(0 168 255 / ${trail.alpha})`);
        context.strokeStyle = stroke;
        context.lineWidth = 1.25;
        context.beginPath();
        context.moveTo(tailX, tailY);
        context.lineTo(headX, headY);
        context.stroke();
      });
      frame = requestAnimationFrame(draw);
    };

    const resizer = new ResizeObserver(resize);
    resizer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      visibility.disconnect();
    };
  }, [count]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
