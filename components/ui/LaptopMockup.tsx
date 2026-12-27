import Image from "next/image";
import type { ImageData } from "@/lib/images";

/**
 * A laptop drawn in CSS, cut off by the right edge of its column so only its left half shows,
 * with `image` (a web page screenshot) on the screen, aligned to the top of the page.
 */
export function LaptopMockup({ image, alt, priority }: { image: ImageData; alt: string; priority?: boolean }) {
  return (
    <figure className="overflow-hidden pb-6 pl-[5%]">
      {/* The laptop is wider than its column; the column clips its right half. */}
      <div className="w-[160%]">
        {/* Lid */}
        <div className="rounded-t-[1.4rem] bg-[#1c1c1e] p-[1.6%] pb-[2.4%] shadow-[0_0_0_1px_#3a3a3c_inset]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-paper-deep">
            <Image
              src={image.src}
              alt={alt}
              fill
              sizes="(min-width: 768px) 75vw, 160vw"
              priority={priority}
              placeholder={image.blurDataURL ? "blur" : "empty"}
              blurDataURL={image.blurDataURL}
              className="object-cover object-top"
            />
          </div>
        </div>
        {/* Base: slightly wider than the lid, with the thumb notch */}
        <div className="relative -ml-[3%] h-[clamp(0.7rem,1.3vw,1.1rem)] w-[108%] rounded-b-[1.2rem] bg-gradient-to-b from-[#d8d8da] via-[#a9a9ad] to-[#6e6e72] shadow-[0_14px_22px_-10px_rgba(30,30,28,0.45)]">
          <span className="absolute left-[44%] top-0 h-[45%] w-[12%] rounded-b-md bg-[#8e8e92]" />
        </div>
      </div>
    </figure>
  );
}
