import { cn } from "@/lib/utils";

export function DemoBadge({ label = "Demo", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border border-primary/40 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-primary",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-primary" aria-hidden="true" />
      {label}
    </span>
  );
}
