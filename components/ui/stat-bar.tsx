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
        <div key={i} className="bg-steel-dark px-6 py-8 text-center">
          <dt className="num text-3xl font-semibold text-white md:text-4xl">
            {item.value}
          </dt>
          <dd className="mt-2 text-sm text-steel-light">{item.label}</dd>
        </div>
      ))}
    </dl>
  );
}
