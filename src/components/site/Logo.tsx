import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-display text-xl font-light tracking-[0.42em] text-foreground [font-stretch:125%]">
        VEL<span className="text-primary">O</span>R
      </span>
      <span className="mt-1.5 flex items-center gap-2 text-[0.55rem] font-semibold tracking-[0.5em] text-muted-foreground">
        <span className="h-px w-4 bg-primary" aria-hidden="true" />
        DETAILING
      </span>
    </span>
  );
}
