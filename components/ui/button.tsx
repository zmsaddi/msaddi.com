import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · steel/charcoal button primitive.
 * Tokens only (no hardcoded colors). Brand blue is reserved for the logo,
 * so the primary action is charcoal `ink`, secondary is `steel`, and
 * `ghost` is a quiet outline.
 */
export type ButtonVariant = "primary" | "steel" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded font-bold leading-none " +
  "min-h-[44px] select-none transition-colors duration-200 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-steel focus-visible:ring-offset-2 focus-visible:ring-offset-canvas " +
  "disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-steel-dark",
  steel: "bg-steel text-white hover:bg-steel-dark",
  ghost: "bg-transparent text-ink border border-line-2 hover:bg-steel-soft",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-7 py-4 text-base",
};

/** Class string for the button look — use on a `<Link>` or `<a>` CTA too. */
export function buttonClassName(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClassName(variant, size, className)} {...props} />
  );
}
