"use client";

import { useEffect, useRef, useState } from "react";

type Props = { video: string; poster: string; label: string };

/**
 * A Chrome-style window bar (tab + address bar) above the recording, so the screen reads as a
 * browser. Sized in container units (cqw) so it scales with the laptop.
 */
function BrowserBar() {
  return (
    <div aria-hidden="true" className="select-none font-sans text-[#1f1f1f]">
      {/* Tab strip */}
      <div className="flex h-[3.4cqw] items-end gap-[0.6cqw] bg-[#d3e3fd] px-[0.8cqw]">
        <span className="mb-[0.5cqw] flex h-[2cqw] w-[2.6cqw] items-center justify-center rounded-full bg-[#c2d6f5] text-[1.1cqw]">⌄</span>
        <div className="flex h-[2.8cqw] w-[21cqw] items-center gap-[0.7cqw] rounded-t-[0.8cqw] bg-white px-[0.9cqw]">
          <span className="flex h-[1.5cqw] w-[1.5cqw] items-center justify-center rounded-[0.2cqw] bg-black text-[0.75cqw] font-bold leading-none text-white">
            HB
          </span>
          <span className="flex-1 truncate text-[1.05cqw]">HUGO BOSS | Official Online Shop</span>
          <span className="text-[1.1cqw] text-[#444]">×</span>
        </div>
        <span className="mb-[0.6cqw] text-[1.5cqw] text-[#444]">+</span>
      </div>
      {/* Toolbar */}
      <div className="flex h-[3.2cqw] items-center gap-[1.4cqw] bg-white px-[1.2cqw] text-[1.35cqw] text-[#444]">
        <span>←</span>
        <span className="text-[#aaa]">→</span>
        <span>↻</span>
        <div className="flex h-[2.3cqw] flex-1 items-center rounded-full bg-[#eef2f8] px-[1.2cqw] text-[1.15cqw] text-[#1f1f1f]">
          hugoboss.com/home
        </div>
        <span className="text-[1.2cqw]">☆</span>
        <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-[#c9a7a3]" />
      </div>
    </div>
  );
}

/** A MacBook-style laptop drawn in CSS, playing a looping, muted screen recording. */
function Laptop({ video, poster, label, play }: Props & { play: boolean }) {
  return (
    <figure className="relative">
      {/* Lid: aluminium edge, black glass bezel, camera notch */}
      <div className="rounded-t-[clamp(10px,1.7vw,26px)] bg-[#c9c9cc] p-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <div className="relative rounded-t-[clamp(9px,1.6vw,24px)] bg-[#0b0b0c] px-[1.6%] pb-[1.9%] pt-[2.3%]">
          <span className="absolute left-1/2 top-[0.75%] h-[clamp(3px,0.35vw,6px)] w-[clamp(3px,0.35vw,6px)] -translate-x-1/2 rounded-full bg-[#1d2430] shadow-[inset_0_0_1px_rgba(120,150,200,0.8)]" />
          <div className="relative overflow-hidden rounded-[2px] bg-white [container-type:inline-size]">
            <BrowserBar />
            <div className="relative aspect-[1280/592] bg-black">
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={video}
              poster={poster}
              aria-label={label}
              muted
              loop
              playsInline
              autoPlay={play}
              preload="metadata"
            />
            </div>
            {/* faint glass reflection */}
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_38%)]" />
          </div>
        </div>
      </div>
      {/* Hinge */}
      <div className="mx-[1.2%] h-[clamp(3px,0.45vw,7px)] bg-gradient-to-b from-[#2a2a2c] to-[#58585c]" />
      {/* Base: wider than the lid, with a front lip and thumb notch */}
      <div className="relative -mx-[6%] h-[clamp(9px,1.25vw,18px)] rounded-b-[clamp(10px,1.4vw,22px)] bg-[linear-gradient(to_bottom,#e9e9eb_0%,#d0d0d3_35%,#a6a6aa_75%,#7a7a7e_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
        <span className="absolute left-1/2 top-0 h-[42%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-gradient-to-b from-[#9c9ca0] to-[#c2c2c5]" />
      </div>
      {/* Contact shadow */}
      <div className="mx-auto -mt-1 h-[clamp(10px,2vw,30px)] w-[96%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(30,30,28,0.32),rgba(30,30,28,0)_70%)] blur-[2px]" />
    </figure>
  );
}

/**
 * On desktop the laptop starts half off the right edge of the page and slides to the centre as
 * you scroll past it (it stays pinned while it moves). Phones, and anyone who prefers reduced
 * motion, get it centred and still; reduced motion also doesn't autoplay the video.
 */
export function ScrollLaptop(props: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = wrap.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      setP(travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // ease-out, and finish a little before the end so it rests centred for a moment
  const t = reduce ? 1 : 1 - Math.pow(1 - Math.min(1, p / 0.8), 3);

  return (
    <>
      {/* Desktop: pinned stage the laptop slides across */}
      <div ref={wrap} className="relative ml-[calc(50%-50vw)] hidden h-[200vh] w-screen md:block">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-x-clip pt-12">
          <div
            className="w-[min(60vw,54rem)] will-change-transform"
            style={{ transform: `translateX(${(1 - t) * 56}%) scale(${0.94 + 0.06 * t})` }}
          >
            <Laptop {...props} play={!reduce} />
          </div>
        </div>
      </div>
      {/* Phones */}
      <div className="px-[6%] md:hidden">
        <Laptop {...props} play={!reduce} />
      </div>
    </>
  );
}
