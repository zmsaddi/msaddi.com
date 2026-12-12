import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · dark statistics band. Numbers render in IBM Plex Mono
 * via `.num` (tabular, LTR-isolated so they read correctly inside Arabic).
 */
export type StatItem = {
  /** The figure, e.g. "1960", "9", "+300". Rendered in mono. */
  value: string;
  /** The caption under the figure. */
  label: string;
};

type StatBarProps = {
  items: StatItem[];
  className?: string;
};

export function StatBar({ items, className }: StatBarProps) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 md:grid-cols-4",
        className,
      )}
    >
      {items.map((item, i) => (
        <div key={i} className="relative bg-steel-dark px-6 py-8 text-start">
          <span
            className="num absolute end-6 top-6 text-xs font-medium text-steel-light"
            aria-hidden="true"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <dt className="num text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {item.value}
          </dt>
          <dd className="mt-4 border-t border-white/10 pt-3 text-sm text-steel-light">
            {item.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}
