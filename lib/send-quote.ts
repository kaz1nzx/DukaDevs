import "server-only";
import { quoteToText, serviceLabel, type QuoteValues } from "@/lib/quote";

export type Delivery = "sent" | "not-configured" | "failed";

/** Há envio por e-mail configurado? Sem ele, o formulário usa o WhatsApp. */
export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.QUOTE_EMAIL_TO);
}

/** Envia a solicitação por e-mail usando a API do Resend (https://resend.com). */
export async function sendQuoteEmail(values: QuoteValues): Promise<Delivery> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_EMAIL_TO;
  const from = process.env.QUOTE_EMAIL_FROM || "Duka Devs <onboarding@resend.dev>";
  if (!apiKey || !to) return "not-configured";

  // Quebras de linha no assunto permitiriam injetar cabeçalhos no e-mail.
  const sender = (values.company || values.name).replace(/\s+/g, " ");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Orçamento: ${serviceLabel(values.service)} (${sender})`,
        text: quoteToText(values),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) return "sent";
    console.error("[orçamento] O Resend recusou o envio:", response.status, await response.text());
    return "failed";
  } catch (error) {
    console.error("[orçamento] Falha ao enviar o e-mail:", error);
    return "failed";
  }
}
