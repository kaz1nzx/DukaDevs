import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center pt-28 pb-20">
      <h1 className="max-w-3xl text-hero text-balance">Esta página não existe.</h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
        O endereço pode ter mudado ou sido digitado errado.
      </p>
      <div className="mt-9 flex flex-wrap gap-x-2 gap-y-3">
        <ButtonLink href="/">Ir para o início</ButtonLink>
        <ButtonLink href="/#contato" variant="quiet">
          Solicitar orçamento
        </ButtonLink>
      </div>
    </div>
  );
}
