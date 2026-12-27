import Image from "next/image";
import type { ImageData } from "@/lib/images";

type Props = {
  image: ImageData;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Tailwind aspect class; defaults to the image's own ratio. */
  aspectClassName?: string;
  /** Black & white until hovered. */
  bw?: boolean;
  /** A cut-out with a transparent background: shown whole, no backing colour, with a soft shadow. */
  cutout?: boolean;
  className?: string;
};

/** next/image with blur placeholder, cropped to a frame. */
export function Photo({ image, alt, sizes, priority, aspectClassName, bw = false, cutout = false, className = "" }: Props) {
  return (
    <div
      className={`group/photo relative ${cutout ? "" : "overflow-hidden bg-paper-deep"} ${aspectClassName ?? ""} ${className}`}
      style={aspectClassName ? undefined : { aspectRatio: `${image.width} / ${image.height}` }}
    >
      <Image
        src={image.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={cutout ? "empty" : image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className={`${cutout ? "object-contain [filter:drop-shadow(0_1px_1px_rgba(30,30,28,0.2))_drop-shadow(0_8px_14px_rgba(30,30,28,0.12))]" : "object-cover"} ${bw ? "bw group-hover/photo:[filter:none]" : ""}`}
      />
    </div>
  );
}
