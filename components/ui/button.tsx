import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { ServiceType } from "@/lib/quote";

type Look = {
  children: ReactNode;
  variant?: "primary" | "quiet" | "light";
  size?: "md" | "sm";
  icon?: LucideIcon;
  className?: string;
};

function look({ variant = "primary", size = "md", className }: Look) {
  return cx("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
}

function Pieces({ children, icon: Icon = ArrowRight }: Look) {
  return (
    <>
      <span className="btn-label">{children}</span>
      <span className="btn-tip" aria-hidden="true">
        <Icon />
      </span>
    </>
  );
}

/**
 * `service` deixa o tipo de serviço já marcado no formulário de orçamento, e `payment`,
 * o número de parcelas do sistema
 * (veja o listener em components/sections/quote-form.tsx).
 */
export function ButtonLink({
  href,
  service,
  payment,
  ...props
}: Look & { href: string; service?: ServiceType; payment?: number }) {
  const external = /^https?:/.test(href);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={look(props)}>
        <Pieces {...props} />
      </a>
    );
  }
  return (
    <Link href={href} data-service={service} data-payment={payment} className={look(props)}>
      <Pieces {...props} />
    </Link>
  );
}

export function SubmitButton({ pending, ...props }: Look & { pending: boolean }) {
  return (
    <button type="submit" disabled={pending} className={look(props)}>
      <Pieces {...props} />
    </button>
  );
}
