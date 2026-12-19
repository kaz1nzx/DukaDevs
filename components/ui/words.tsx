import { Fragment, type CSSProperties } from "react";

/** Quebra o texto em palavras que sobem uma a uma (veja .words em globals.css). */
export function Words({ children }: { children: string }) {
  return (
    <span className="words">
      {children.split(" ").map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span>
            <span style={{ "--i": index } as CSSProperties}>{word}</span>
          </span>
        </Fragment>
      ))}
    </span>
  );
}
