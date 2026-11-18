import { MoveHorizontal } from "lucide-react";
import { useId, useState } from "react";

type BeforeAfterProps = {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

/** Draggable comparison slider. Uses a native range input so it works with keyboard and touch. */
export function BeforeAfter({ before, after, beforeAlt, afterAlt }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);
  const inputId = useId();

  return (
    <div className="group relative aspect-[4/3] w-full select-none overflow-hidden bg-card sm:aspect-[16/9]">
      <img
        src={after}
        alt={afterAlt}
        width={1600}
        height={1008}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <img
        src={before}
        alt={beforeAlt}
        width={1600}
        height={1008}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />

      <span className="pointer-events-none absolute left-5 top-5 bg-background/70 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-foreground backdrop-blur-md">
        Przed
      </span>
      <span className="pointer-events-none absolute right-5 top-5 bg-primary px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-primary-foreground">
        Po
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-px bg-primary"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background/80 text-primary shadow-gold backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
          <MoveHorizontal className="size-5" />
        </span>
      </div>

      <label htmlFor={inputId} className="sr-only">
        Przesuń, aby porównać stan samochodu przed i po detailingu
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-valuetext={`${position}% zdjęcia „przed”`}
        className="absolute inset-0 h-full w-full cursor-ew-resize appearance-none opacity-0"
      />
    </div>
  );
}
