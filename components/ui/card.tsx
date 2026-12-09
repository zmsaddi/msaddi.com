import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · surface card — white, ~10px radius, hairline border and a
 * soft shadow. `interactive` adds a quiet lift on hover for clickable cards.
 */
type CardProps = {
  interactive?: boolean;
} & React.HTMLAttributes<HTMLDivElement>;

export function Card({ interactive = false, className, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[10px] border border-line bg-card shadow-[0_1px_2px_rgba(22,25,29,0.04),0_8px_24px_-12px_rgba(22,25,29,0.12)]",
        interactive &&
          "transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-line-2 hover:shadow-[0_2px_4px_rgba(22,25,29,0.06),0_16px_40px_-16px_rgba(22,25,29,0.2)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
