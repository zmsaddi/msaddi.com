import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · full-width real-photo band (e.g. the workshop shot under
 * the hero). Steel placeholder background shows while the image loads; an
 * optional eyebrow/caption sits on a gradient scrim at the bottom.
 */
type PhotoBandProps = {
  src: string;
  alt: string;
  eyebrow?: string;
  caption?: string;
  priority?: boolean;
  /** Tailwind aspect-ratio classes; defaults to a wide cinematic band. */
  aspectClassName?: string;
  className?: string;
};

export function PhotoBand({
  src,
  alt,
  eyebrow,
  caption,
  priority = false,
  aspectClassName = "aspect-[16/9] md:aspect-[21/9]",
  className,
}: PhotoBandProps) {
  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden rounded-xl bg-steel",
        aspectClassName,
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 1400px) 100vw, 1400px"
        className="object-cover"
      />
      {eyebrow || caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-steel-dark/80 to-transparent p-6 md:p-8">
          {eyebrow ? (
            <span className="eyebrow text-steel-light">{eyebrow}</span>
          ) : null}
          {caption ? (
            <span className="mt-1 block text-lg font-bold text-white">{caption}</span>
          ) : null}
        </figcaption>
      ) : null}
    </figure>
  );
}
