"use client";

import { ChevronDown, CircleCheck, LoaderCircle, MessageCircle, SendHorizontal } from "lucide-react";
import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { requestQuote } from "@/app/actions";
import { ButtonLink, SubmitButton } from "@/components/ui/button";
import { systemPlan } from "@/content/pricing";
import { cx } from "@/lib/cx";
import { formatBRL } from "@/lib/format";
import { installmentLabel, systemInstallments } from "@/lib/installments";
import {
  emptyQuote,
  limits,
  readQuote,
  serviceTypes,
  validateQuote,
  type QuoteField,
  type QuoteState,
} from "@/lib/quote";
import { quoteWhatsAppUrl } from "@/lib/whatsapp";

const initialState: QuoteState = { status: "idle", values: emptyQuote, errors: {} };
const fieldOrder: QuoteField[] = ["name", "email", "company", "service", "payment", "description"];

function Field({
  name,
  label,
  optional,
  error,
  className,
  children,
}: {
  name: QuoteField;
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
        {optional && <span className="font-normal text-haze"> (opcional)</span>}
      </label>
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

function FieldError({ name, error }: { name: QuoteField; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${name}-error`} className="mt-2 text-sm text-danger">
      {error}
    </p>
  );
}

/** `viaWhatsApp`: o pedido segue por uma conversa no WhatsApp, e não por e-mail. */
export function QuoteForm({ viaWhatsApp }: { viaWhatsApp: boolean }) {
  const [state, action, pending] = useActionState(requestQuote, initialState);
  const [service, setService] = useState("");
  const [payment, setPayment] = useState("");
  const [dismissed, setDismissed] = useState<QuoteState | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Botões "Quero uma landing page", "Solicitar Landing Page" etc. levam até aqui
  // com o serviço já marcado: basta o link ter o atributo data-service. O botão do
  // Sistema Exclusivo também traz o parcelamento escolhido no card (data-payment).
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLElement>("[data-service]");
      if (link?.dataset.service) setService(link.dataset.service);
      if (link?.dataset.payment) setPayment(link.dataset.payment);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (state.status === "invalid") {
      const first = fieldOrder.find((field) => state.errors[field]);
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      resultRef.current?.focus();
    }
  }, [state]);

  const finished =
    (state.status === "sent" || state.status === "whatsapp") && dismissed !== state;

  if (finished) {
    const sent = state.status === "sent";
    const Icon = sent ? CircleCheck : MessageCircle;
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="flex h-full flex-col items-start justify-center py-10 outline-none"
      >
        <Icon aria-hidden="true" strokeWidth={1.5} className="size-12 text-signal" />
        <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em]">
          {sent ? "Solicitação enviada" : "Falta um passo"}
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-mist">
          {sent ? (
            <>
              Recebemos os dados do seu projeto e vamos responder por{" "}
              <span className="whitespace-nowrap">e-mail</span>.
            </>
          ) : (
            "Sua solicitação já está escrita no WhatsApp: toque em enviar por lá. Se a conversa não abriu, use o botão abaixo."
          )}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          {state.whatsappUrl && (
            <ButtonLink
              href={state.whatsappUrl}
              variant={sent ? "quiet" : "primary"}
              icon={MessageCircle}
            >
              {sent ? "Continuar no WhatsApp" : "Abrir o WhatsApp"}
            </ButtonLink>
          )}
          <button
            type="button"
            onClick={() => {
              setService("");
              setPayment("");
              setDismissed(state);
            }}
            className="cursor-pointer text-mist underline decoration-line-strong underline-offset-4 transition-colors hover:text-paper"
          >
            Fazer outra solicitação
          </button>
        </div>
      </div>
    );
  }

  // Depois de concluir e voltar, o formulário recomeça vazio.
  const values = dismissed === state ? emptyQuote : state.values;
  const errors = dismissed === state ? {} : state.errors;
  const describe = (name: QuoteField) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={(event) => {
        // Mantém o que foi digitado: o envio por `action` limparia os campos.
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        if (viaWhatsApp) {
          // Precisa acontecer no próprio clique, senão o navegador bloqueia a nova aba.
          const quote = readQuote(data);
          const url = quoteWhatsAppUrl(quote);
          const valid = Object.keys(validateQuote(quote)).length === 0;
          if (url && valid) window.open(url, "_blank", "noopener");
        }
        startTransition(() => action(data));
      }}
      noValidate
      className="grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      <Field name="name" label="Nome" error={errors.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          maxLength={limits.name}
          defaultValue={values.name}
          className="field"
          {...describe("name")}
        />
      </Field>

      <Field name="email" label="E-mail" error={errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={limits.email}
          defaultValue={values.email}
          className="field"
          {...describe("email")}
        />
      </Field>

      <Field
        name="company"
        label="Nome da empresa"
        optional
        error={errors.company}
        className="sm:col-span-2"
      >
        <input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={limits.company}
          defaultValue={values.company}
          className="field"
          {...describe("company")}
        />
      </Field>

      <fieldset className="sm:col-span-2" {...describe("service")}>
        <legend className="mb-2 text-sm font-medium">Tipo de serviço desejado</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {serviceTypes.map((type) => (
            <label
              key={type.value}
              className={cx(
                "flex cursor-pointer items-center gap-3 rounded-[4px] border bg-ink px-3.5 py-3 transition-colors",
                "has-checked:border-signal has-checked:bg-electric/12 has-focus-visible:ring-3 has-focus-visible:ring-signal/30",
                errors.service
                  ? "border-danger"
                  : "border-line-strong hover:border-[rgb(160_184_226/0.45)]",
              )}
            >
              <input
                type="radio"
                name="service"
                value={type.value}
                checked={service === type.value}
                onChange={() => setService(type.value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="slash w-7 shrink-0 bg-line-strong transition-colors [--slash-h:0.75rem] peer-checked:bg-signal"
              />
              {type.label}
            </label>
          ))}
        </div>
        <FieldError name="service" error={errors.service} />
      </fieldset>

      {service === "sistema" && (
        <Field name="payment" label="Forma de pagamento" optional className="sm:col-span-2">
          <div className="relative">
            <select
              id="payment"
              name="payment"
              value={payment}
              onChange={(event) => setPayment(event.target.value)}
              aria-describedby="payment-hint"
              className="field cursor-pointer appearance-none pr-11"
            >
              <option value="">Combinar depois</option>
              {systemInstallments.map((option) => (
                <option key={option.count} value={option.count}>
                  {installmentLabel(option)}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-mist"
            />
          </div>
          <p id="payment-hint" className="mt-2 text-sm leading-relaxed text-mist">
            Simulação sobre o investimento inicial de {formatBRL(systemPlan.amount)}.
          </p>
        </Field>
      )}

      <Field
        name="description"
        label="Descrição do projeto"
        error={errors.description}
        className="sm:col-span-2"
      >
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          maxLength={limits.description}
          defaultValue={values.description}
          placeholder="O que você precisa, para quem é e o que já existe hoje."
          className="field min-h-32 resize-y"
          {...describe("description")}
        />
      </Field>

      {/* Armadilha para robôs: invisível e fora da navegação por teclado. */}
      <div aria-hidden="true" className="absolute -left-[999rem]">
        <label>
          Não preencha
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        {state.status === "failed" && dismissed !== state && (
          <div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            className="mb-6 rounded-[4px] border border-danger/50 bg-danger/8 p-4 leading-relaxed outline-none"
          >
            <p>
              Não conseguimos enviar sua solicitação agora. O que você escreveu continua aqui: tente
              de novo em alguns instantes.
            </p>
            {state.whatsappUrl && (
              <a
                href={state.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-signal underline underline-offset-4"
              >
                Enviar pelo WhatsApp
              </a>
            )}
          </div>
        )}
        <SubmitButton
          pending={pending}
          icon={pending ? LoaderCircle : viaWhatsApp ? MessageCircle : SendHorizontal}
          className={cx("max-sm:w-full", pending && "is-pending")}
        >
          {pending ? "Enviando" : viaWhatsApp ? "Enviar pelo WhatsApp" : "Enviar solicitação"}
        </SubmitButton>
      </div>
    </form>
  );
}
