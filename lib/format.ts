const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 1499 vira "R$ 1.499,00". */
export function formatBRL(amount: number) {
  return brl.format(amount);
}

/** Separa um valor em reais para permitir hierarquia visual entre inteiro e centavos. */
export function splitBRL(amount: number) {
  const parts = new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  const [integer, cents] = parts.split(",");
  return { integer, cents };
}
