import { services } from "@/content/services";

/** Faixa com os serviços, que anda conforme a rolagem. Decorativa: o conteúdo vem logo abaixo. */
export function Ticker() {
  const items = [...services, ...services, ...services];
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-line py-8 select-none lg:py-11">
      <div className="ticker flex w-max items-center gap-8 lg:gap-14">
        {items.map((service, index) => (
          <span
            key={index}
            className="flex items-center gap-8 text-5xl font-semibold tracking-[-0.045em] whitespace-nowrap lg:gap-14 lg:text-[5.5rem]"
          >
            <span className={index % 2 === 1 ? "text-paper/40" : undefined}>{service.title}</span>
            <span className="flex [--slash-h:1.75rem] lg:[--slash-h:3.25rem]">
              <span className="slash w-16 bg-linear-to-tr from-electric to-signal lg:w-28" />
              <span className="slash slash-next w-11 bg-signal lg:w-20" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
