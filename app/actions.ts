"use server";

import { emptyQuote, readQuote, validateQuote, type QuoteState } from "@/lib/quote";
import { sendQuoteEmail } from "@/lib/send-quote";
import { quoteWhatsAppUrl } from "@/lib/whatsapp";

export async function requestQuote(_previous: QuoteState, formData: FormData): Promise<QuoteState> {
  const values = readQuote(formData);

  // Campo invisível para pessoas: se veio preenchido, é um robô.
  if (formData.get("website")) return { status: "sent", values: emptyQuote, errors: {} };

  const errors = validateQuote(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", values, errors };

  const whatsappUrl = quoteWhatsAppUrl(values) ?? undefined;
  const delivery = await sendQuoteEmail(values);

  if (delivery === "sent") return { status: "sent", values, errors: {}, whatsappUrl };
  if (delivery === "not-configured") {
    if (whatsappUrl) return { status: "whatsapp", values, errors: {}, whatsappUrl };
    console.error(
      "[orçamento] Nenhum canal de envio configurado. Defina RESEND_API_KEY e QUOTE_EMAIL_TO, ou o número de WhatsApp em content/site.ts.",
    );
  }
  return { status: "failed", values, errors: {}, whatsappUrl };
}
