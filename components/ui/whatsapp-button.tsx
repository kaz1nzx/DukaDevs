import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { defaultWhatsAppMessage, whatsAppUrl } from "@/lib/whatsapp";

/**
 * Sem número em content/site.ts, o botão não é publicado (seria um link quebrado).
 * Em desenvolvimento ele continua visível, com um lembrete do que falta preencher.
 */
export function WhatsAppButton({
  variant = "light",
  className,
}: {
  variant?: "light" | "quiet";
  className?: string;
}) {
  const url = whatsAppUrl();

  if (url) {
    return (
      <ButtonLink href={url} variant={variant} icon={MessageCircle} className={className}>
        Falar no WhatsApp
      </ButtonLink>
    );
  }

  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div>
      <ButtonLink
        href={`https://wa.me/?text=${encodeURIComponent(defaultWhatsAppMessage)}`}
        variant={variant}
        icon={MessageCircle}
        className={className}
      >
        Falar no WhatsApp
      </ButtonLink>
      <p className="mt-3 max-w-xs text-sm">
        Defina o número em content/site.ts. Este aviso só aparece em desenvolvimento.
      </p>
    </div>
  );
}
