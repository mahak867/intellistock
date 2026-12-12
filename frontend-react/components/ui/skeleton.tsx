import { cn } from "@/lib/utils";

/** A placeholder bar shown while data loads. Screen readers hear `label` once instead of a row of empty boxes. */
export function Skeleton({ className }: { className?: string }) {
  return <span aria-hidden className={cn("skeleton block rounded-md", className)} />;
}

export function SkeletonLines({ lines = 3, label = "Loading", className }: { lines?: number; label?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn("space-y-2.5", className)}>
      <span className="sr-only">{label}…</span>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn("h-3.5", i === lines - 1 ? "w-3/5" : i % 2 ? "w-11/12" : "w-full")} />
      ))}
    </div>
  );
}
