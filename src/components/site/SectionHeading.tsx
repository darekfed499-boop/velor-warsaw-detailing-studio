import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  id,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className={cn("eyebrow flex items-center gap-4", align === "center" && "justify-center")}>
        <span className="h-px w-10 bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-6 text-balance text-4xl font-light leading-[1.05] text-foreground sm:text-5xl lg:text-6xl"
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-6 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
