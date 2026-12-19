import type { ReactNode } from "react";
import { InView } from "@/components/ui/in-view";
import { Words } from "@/components/ui/words";

export function SectionHeading({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <InView className="max-w-3xl">
      <h2 id={id} className="text-title text-balance">
        <Words>{title}</Words>
      </h2>
      {children && (
        <p className="after-words mt-5 max-w-2xl text-lg leading-relaxed text-mist text-pretty">
          {children}
        </p>
      )}
    </InView>
  );
}
