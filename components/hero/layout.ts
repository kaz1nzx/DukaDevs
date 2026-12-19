/**
 * Posição das três interfaces no palco do hero (1240 x 620).
 * O rascunho e a versão pronta usam as mesmas medidas, para o corte encaixar.
 */
export const stage = { width: 1240, height: 620 };

export const system = { x: 0, y: 150, width: 520, height: 420 };
export const landing = { x: 400, y: 20, width: 760, height: 500 };
export const phone = { x: 1040, y: 236, width: 190, height: 376 };

/** Deslocamento sutil conforme o cursor, com profundidades diferentes. */
export function depth(amount: number) {
  return {
    transform: `translate(calc(var(--px, 0) * ${amount}px), calc(var(--py, 0) * ${amount}px))`,
  };
}
