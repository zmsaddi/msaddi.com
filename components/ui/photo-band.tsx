import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Redesign 2026-12 · full-width real-photo band (e.g. the workshop shot under
 * the hero). Steel placeholder background shows while the image loads; an
 * optional eyebrow/caption sits on a gradient scrim at the bottom.
 *
 * Image → video swap: pass `video` (an mp4/webm URL) to replace the still with
 * a muted, looping background clip. `src` is then used as the poster and the
 * no-JS fallback, so the swap is a one-prop change with no layout shift.
 * NOTE: when a real `video` is wired, verify `prefers-reduced-motion` handling
 * before release (the hero clip should hold on the poster for reduced motion).
 */
type PhotoBandProps = {
  src: string;
  alt: string;
  /** Optional background video URL; when set, replaces the still image. */
  video?: string;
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
  video,
  eyebrow,
  caption,
  priority = false,
  aspectClassName = "aspect-[16/10] md:aspect-[16/9]",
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
      {video ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster={src}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={alt}
        >
          <source src={video} />
        </video>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1400px) 100vw, 1400px"
          className="object-cover object-[center_85%]"
        />
      )}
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
