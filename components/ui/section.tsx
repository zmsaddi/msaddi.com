import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · page section primitive — generous vertical rhythm and a
 * centered content container. `tone` selects the surface; `dark` bands carry
 * the faint hairline-grid texture.
 */
export type SectionTone = "default" | "muted" | "dark";

const tones: Record<SectionTone, string> = {
  default: "bg-canvas text-ink",
  muted: "bg-canvas-2 text-ink",
  dark: "bg-steel-dark text-white grid-hairline",
};

type SectionProps = {
  tone?: SectionTone;
  /** Remove the inner max-width container (full-bleed children). */
  bleed?: boolean;
  containerClassName?: string;
} & React.HTMLAttributes<HTMLElement>;

export function Section({
  tone = "default",
  bleed = false,
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("py-16 md:py-24 lg:py-28", tones[tone], className)} {...props}>
      {bleed ? (
        children
      ) : (
        <div
          className={cn(
            "mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12",
            containerClassName,
          )}
        >
          {children}
        </div>
      )}
    </section>
  );
}
