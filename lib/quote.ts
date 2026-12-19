import { formatBRL } from "@/lib/format";
import { findInstallment, installmentLabel, interestLabel } from "@/lib/installments";

export const serviceTypes = [
  { value: "landing-page", label: "Landing Page" },
  { value: "sistema", label: "Sistema personalizado" },
  { value: "solucao-digital", label: "Solução digital" },
  { value: "nao-sei", label: "Ainda não sei" },
] as const;

export type ServiceType = (typeof serviceTypes)[number]["value"];

export type QuoteField = "name" | "email" | "company" | "service" | "payment" | "description";
export type QuoteValues = Record<QuoteField, string>;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

export type QuoteState = {
  status: "idle" | "invalid" | "sent" | "whatsapp" | "failed";
  values: QuoteValues;
  errors: QuoteErrors;
  /** Conversa no WhatsApp com a solicitação já escrita, quando há número configurado. */
  whatsappUrl?: string;
};

export const emptyQuote: QuoteValues = {
  name: "",
  email: "",
  company: "",
  service: "",
  payment: "",
  description: "",
};

export const limits: Record<QuoteField, number> = {
  name: 120,
  email: 254,
  company: 160,
  service: 40,
  payment: 4,
  description: 4000,
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readQuote(formData: FormData): QuoteValues {
  const read = (field: QuoteField) => {
    const value = formData.get(field);
    return typeof value === "string" ? value.trim().slice(0, limits[field]) : "";
  };
  const service = read("service");
  const payment = read("payment");
  return {
    name: read("name"),
    email: read("email"),
    company: read("company"),
    service,
    // O parcelamento só existe no sistema, e só nas opções publicadas.
    payment: service === "sistema" && findInstallment(payment) ? payment : "",
    description: read("description"),
  };
}

export function validateQuote(values: QuoteValues): QuoteErrors {
  const errors: QuoteErrors = {};
  if (values.name.length < 2) errors.name = "Informe seu nome.";
  if (!values.email) errors.email = "Informe seu e-mail.";
  else if (!emailPattern.test(values.email))
    errors.email = "Confira o e-mail. Exemplo: nome@empresa.com.br";
  if (!serviceTypes.some((type) => type.value === values.service))
    errors.service = "Escolha o tipo de serviço.";
  if (values.description.length < 10)
    errors.description = "Descreva o projeto em pelo menos uma frase.";
  return errors;
}

export function serviceLabel(value: string) {
  return serviceTypes.find((type) => type.value === value)?.label ?? value;
}

function paymentLine(payment: string) {
  const option = findInstallment(payment);
  if (!option) return [];
  const details =
    option.count === 1
      ? ""
      : ` (total de ${formatBRL(option.total)}, juros de ${interestLabel})`;
  return [`Pagamento do investimento inicial: ${installmentLabel(option)}${details}`];
}

/** Texto da solicitação, igual no e-mail e no WhatsApp. */
export function quoteToText(values: QuoteValues) {
  return [
    `Nome: ${values.name}`,
    `E-mail: ${values.email}`,
    `Empresa: ${values.company || "não informada"}`,
    `Serviço: ${serviceLabel(values.service)}`,
    ...paymentLine(values.payment),
    "",
    values.description,
  ].join("\n");
}
