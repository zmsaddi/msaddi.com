import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · section heading — steel eyebrow + large Almarai title +
 * optional lead paragraph. On a dark band pass `onDark` to flip text colors.
 */
type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  onDark?: boolean;
  className?: string;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  onDark = false,
  className,
  as = "h2",
}: SectionHeadingProps) {
  const Title = as;
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className={cn("eyebrow", onDark && "text-steel-light")}>{eyebrow}</p>
      ) : null}
      <Title
        className={cn(
          "mt-3 font-extrabold tracking-tight",
          as === "h1"
            ? "text-4xl leading-[1.1] sm:text-5xl md:text-6xl"
            : "text-3xl leading-[1.15] sm:text-4xl md:text-5xl",
          onDark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Title>
      {subtitle ? (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed",
            onDark ? "text-steel-light" : "text-ink-2",
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
