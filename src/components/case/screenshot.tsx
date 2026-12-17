import Image, { type StaticImageData } from "next/image";

/**
 * A screenshot in a bordered frame. Pass a static import so next/image knows
 * the real width and height (no layout shift).
 */
export function Screenshot({
  src,
  alt,
  label,
  caption,
}: {
  src: StaticImageData;
  alt: string;
  /** Short mono label for the frame's top bar, e.g. "record review". */
  label?: string;
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded border border-border bg-surface">
        {label && (
          <div className="flex h-8 items-center border-b border-border px-3 font-mono text-xs text-muted">
            {label}
          </div>
        )}
        <Image
          src={src}
          alt={alt}
          sizes="(min-width: 1024px) 768px, 100vw"
          className="block h-auto w-full"
        />
      </div>
      {caption && <figcaption className="mt-3 text-sm text-muted">{caption}</figcaption>}
    </figure>
  );
}
