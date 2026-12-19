import { site } from "@/content/site";
import { quoteToText, type QuoteValues } from "@/lib/quote";

export const defaultWhatsAppMessage =
  "Olá! Vim pelo site da Duka Devs e quero conversar sobre um projeto.";

/** Link de conversa no WhatsApp, ou `null` enquanto o número não estiver definido. */
export function whatsAppUrl(
  message: string = defaultWhatsAppMessage,
  number: string = site.whatsapp,
) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Conversa com a solicitação de orçamento já escrita. */
export function quoteWhatsAppUrl(values: QuoteValues) {
  return whatsAppUrl(`Olá! Quero solicitar um orçamento.\n\n${quoteToText(values)}`);
}
