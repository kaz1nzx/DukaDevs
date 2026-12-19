"use client";

import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { systemPlan } from "@/content/pricing";
import { formatBRL } from "@/lib/format";
import { interestLabel, systemInstallments } from "@/lib/installments";

/**
 * Simulador de parcelas do Sistema Exclusivo. Começa no maior parcelamento, e a opção
 * escolhida acompanha o botão até o formulário de orçamento. `children` fica entre os dois.
 */
export function SystemPayment({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState(systemInstallments[systemInstallments.length - 1]);
  const { count, value, total } = selected;

  return (
    <>
      <fieldset className="mt-8 border-t border-line pt-8">
        <legend className="sr-only">Forma de pagamento</legend>
        <p aria-hidden="true" className="font-semibold">
          Forma de pagamento
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {systemInstallments.map((option) => (
            <label
              key={option.count}
              className="flex h-11 cursor-pointer items-center justify-center rounded-[4px] border border-line-strong bg-ink text-mist transition-colors select-none hover:border-[rgb(160_184_226/0.45)] hover:text-paper has-checked:border-signal has-checked:bg-electric/12 has-checked:font-medium has-checked:text-paper has-focus-visible:ring-3 has-focus-visible:ring-signal/30"
            >
              <input
                type="radio"
                name="parcelas"
                value={option.count}
                checked={option.count === count}
                onChange={() => setSelected(option)}
                className="sr-only"
              />
              {option.count === 1 ? "À vista" : `${option.count}x`}
            </label>
          ))}
        </div>
        <div aria-live="polite" className="mt-5 overflow-hidden">
          {/* A chave reinicia a animação a cada troca. */}
          <div key={count} className="swap">
            <p className="text-3xl font-semibold tracking-[-0.03em] tabular-nums">
              {count > 1 && (
                <span className="text-xl tracking-normal text-signal">{count}x de </span>
              )}
              {formatBRL(value)}
            </p>
            <p className="mt-2 min-h-[2lh] text-sm leading-relaxed text-mist text-pretty">
              {count === 1
                ? "Pagamento único, sem juros."
                : `Total de ${formatBRL(total)}, com juros de ${interestLabel}.`}
            </p>
          </div>
        </div>
      </fieldset>

      {children}

      <div className="@container mt-auto pt-10">
        <ButtonLink
          href="/#contato"
          service="sistema"
          payment={count}
          variant="quiet"
          className="btn-wrap max-sm:w-full"
        >
          {systemPlan.cta}
        </ButtonLink>
      </div>
    </>
  );
}
