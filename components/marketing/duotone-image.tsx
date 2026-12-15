import Image from "next/image";

type Tone = "ink" | "brick" | "none";

type Motion = "wipe" | "parallax" | "none";

const toneStyles: Record<Tone, string> = {
  ink: "bg-ink",
  brick: "bg-brick",
  none: "bg-line",
};

type DuotoneImageProps = {
  src: string;
  alt: string;
  tone?: Tone;
  /**
   * How the photograph arrives. `wipe` lays it down behind a travelling edge,
   * `parallax` lets it drift against the scroll, `none` leaves it alone for
   * frames that are already moving.
   */
  motion?: Motion;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  /** The single above-the-fold image on a route: preload it, high priority. */
  hero?: boolean;
};

export function DuotoneImage({
  src,
  alt,
  tone = "ink",
  motion = "wipe",
  className = "",
  imageClassName = "",
  sizes = "100vw",
  hero = false,
}: DuotoneImageProps) {
  return (
    <div
      className={`relative overflow-hidden ${toneStyles[tone]} ${className}`}
      data-wipe={motion === "wipe" ? "" : undefined}
      data-parallax={motion === "parallax" ? "" : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={hero}
        fetchPriority={hero ? "high" : "auto"}
        loading={hero ? "eager" : "lazy"}
        className={`object-cover grayscale contrast-[1.08] ${
          tone === "brick"
            ? "mix-blend-multiply brightness-125"
            : tone === "ink"
              ? "mix-blend-luminosity"
              : ""
        } ${imageClassName}`}
      />
    </div>
  );
}
