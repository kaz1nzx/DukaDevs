import { systemPlan } from "@/content/pricing";
import { formatBRL } from "@/lib/format";

export type Installment = { count: number; value: number; total: number };

const cents = (amount: number) => Math.round(amount * 100) / 100;

/** Parcelas fixas com juros compostos (Tabela Price). Uma parcela só = à vista, sem juros. */
export function installment(amount: number, count: number, monthlyRate: number): Installment {
  if (count <= 1) return { count: 1, value: amount, total: amount };
  const value = cents(
    monthlyRate > 0
      ? (amount * monthlyRate) / (1 - (1 + monthlyRate) ** -count)
      : amount / count,
  );
  return { count, value, total: cents(value * count) };
}

/** Opções do Sistema Exclusivo, calculadas a partir de content/pricing.ts. */
export const systemInstallments = systemPlan.installments.counts.map((count) =>
  installment(systemPlan.amount, count, systemPlan.installments.monthlyRate),
);

const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const { monthlyRate } = systemPlan.installments;

/** "2,99% ao mês (42,41% ao ano)". Os espaços fixos evitam quebrar a linha dentro do parêntese. */
export const interestLabel = `${percent.format(monthlyRate)} ao mês (${percent.format(
  (1 + monthlyRate) ** 12 - 1,
)}\u00a0ao\u00a0ano)`;

/** "À vista, R$ 1.499,00" ou "6x de R$ 276,62" */
export function installmentLabel({ count, value }: Installment) {
  return count === 1 ? `À vista, ${formatBRL(value)}` : `${count}x de ${formatBRL(value)}`;
}

/** O formulário guarda só o número de parcelas; valores vindos de fora da lista são ignorados. */
export function findInstallment(payment: string) {
  return systemInstallments.find((option) => String(option.count) === payment);
}
