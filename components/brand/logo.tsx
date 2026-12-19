import Image from "next/image";
import mark from "@/public/brand/logo.png";
import { cx } from "@/lib/cx";

/** Símbolo oficial (recortado do arquivo original, sem alterações) + nome da marca. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-3", className)}>
      <Image src={mark} alt="" sizes="64px" loading="eager" className="h-auto w-12" />
      <span className="text-lg font-semibold tracking-[-0.03em]">Duka Devs</span>
    </span>
  );
}
