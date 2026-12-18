import { cn } from "@/lib/utils";

/** Marca do Cedar Valley Bank: um cedro sobre o vale. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      role="img"
      aria-label="Cedar Valley Bank"
      className={cn("size-10 shrink-0", className)}
    >
      <rect width="40" height="40" rx="11" className="fill-primary" />
      <path
        d="M20 7l6.5 9h-3.4l5.4 7.5H22V28h-4v-4.5h-6.5l5.4-7.5h-3.4z"
        className="fill-primary-foreground"
      />
      <path
        d="M8 31c4-3 8-3 12 0s8 3 12 0"
        fill="none"
        strokeWidth="2.2"
        strokeLinecap="round"
        className="stroke-brand-glow"
      />
    </svg>
  );
}
