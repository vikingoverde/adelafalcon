"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type LaptopSlide = {
  /** Looping screen recording (.mp4). Leave out for a "video to come" screen. */
  video?: string;
  poster?: string;
  /** Address bar text, e.g. "hugoboss.com/home". */
  url?: string;
  /** Browser tab title. */
  tab?: string;
  /** Short caption under the laptop. */
  caption?: string;
  /** Description of the recording for screen readers. */
  alt?: string;
  /** The complete recording, opened when the laptop is clicked. */
  full?: string;
  /** A still screenshot for the screen, when there is no video. */
  image?: string;
  /** Tablets only: screen colour around a video that doesn't fill it (default black). */
  bg?: string;
};

export type Device = "laptop" | "tablet";

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * A Chrome-style window bar (tab + address bar) above the recording, so the screen reads as a
 * browser. Sized in container units (cqw) so it scales with the laptop.
 */
function BrowserBar({ url, tab }: { url: string; tab: string }) {
  return (
    <div aria-hidden="true" className="select-none font-sans text-[#1f1f1f]">
      {/* Tab strip */}
      <div className="flex h-[3.4cqw] items-end gap-[0.6cqw] bg-[#d3e3fd] px-[0.8cqw]">
        <span className="mb-[0.5cqw] flex h-[2cqw] w-[2.6cqw] items-center justify-center rounded-full bg-[#c2d6f5] text-[1.1cqw]">⌄</span>
        <div className="flex h-[2.8cqw] w-[21cqw] items-center gap-[0.7cqw] rounded-t-[0.8cqw] bg-white px-[0.9cqw]">
          <span className="flex h-[1.5cqw] w-[1.5cqw] items-center justify-center rounded-[0.2cqw] bg-black text-[0.75cqw] font-bold leading-none text-white">
            HB
          </span>
          <span className="flex-1 truncate text-[1.05cqw]">{tab}</span>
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
          {url}
        </div>
        <span className="text-[1.2cqw]">☆</span>
        <span className="h-[1.8cqw] w-[1.8cqw] rounded-full bg-[#c9a7a3]" />
      </div>
    </div>
  );
}

/** A MacBook-style laptop drawn in CSS, playing a looping, muted screen recording. */
function Laptop({ slide, play }: { slide: LaptopSlide; play: boolean }) {
  return (
    <div className="relative">
      {/* Lid: aluminium edge, black glass bezel, camera notch */}
      <div className="rounded-t-[clamp(10px,1.7vw,26px)] bg-[#c9c9cc] p-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]">
        <div className="relative rounded-t-[clamp(9px,1.6vw,24px)] bg-[#0b0b0c] px-[1.6%] pb-[1.9%] pt-[2.3%]">
          <span className="absolute left-1/2 top-[0.75%] h-[clamp(3px,0.35vw,6px)] w-[clamp(3px,0.35vw,6px)] -translate-x-1/2 rounded-full bg-[#1d2430] shadow-[inset_0_0_1px_rgba(120,150,200,0.8)]" />
          <div className="relative overflow-hidden rounded-[2px] bg-white [container-type:inline-size]">
            <BrowserBar url={slide.url ?? "hugoboss.com"} tab={slide.tab ?? "HUGO BOSS | Official Online Shop"} />
            <div className="relative aspect-[1280/592] bg-black">
              {!slide.video && slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- static screenshot inside a drawn frame
                <img src={slide.image} alt={slide.alt ?? ""} className="absolute inset-0 h-full w-full object-cover object-top" />
              ) : slide.video ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src={slide.video}
                  poster={slide.poster}
                  aria-label={slide.alt}
                  muted
                  loop
                  playsInline
                  autoPlay={play}
                  preload="metadata"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-paper-deep">
                  <span className="text-micro uppercase text-red">(Video to come)</span>
                </div>
              )}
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
    </div>
  );
}

/**
 * An iPad-style tablet in landscape, drawn in CSS: aluminium rim, even black bezel, camera on the
 * long edge. The video is shown whole (letterboxed on the slide's `bg` colour).
 */
function Tablet({ slide, play }: { slide: LaptopSlide; play: boolean }) {
  return (
    <div className="relative">
      <div className="rounded-[clamp(14px,2.6vw,38px)] bg-[linear-gradient(145deg,#e4e4e6_0%,#b9b9bd_45%,#d6d6d9_100%)] p-[0.45%] shadow-[0_18px_40px_-18px_rgba(30,30,28,0.45),inset_0_1px_0_rgba(255,255,255,0.7)]">
        <div className="relative rounded-[clamp(13px,2.45vw,36px)] bg-[#0b0b0c] p-[2.6%]">
          <span className="absolute left-1/2 top-[1.05%] h-[clamp(3px,0.35vw,6px)] w-[clamp(3px,0.35vw,6px)] -translate-x-1/2 rounded-full bg-[#1d2430] shadow-[inset_0_0_1px_rgba(120,150,200,0.8)]" />
          <div className="relative aspect-[1180/820] overflow-hidden rounded-[clamp(5px,0.9vw,14px)]" style={{ background: slide.bg ?? "#000" }}>
            {slide.video ? (
              <video
                className="absolute inset-0 h-full w-full object-contain"
                src={slide.video}
                poster={slide.poster}
                aria-label={slide.alt}
                muted
                loop
                playsInline
                autoPlay={play}
                preload="metadata"
              />
            ) : slide.image ? (
              // eslint-disable-next-line @next/next/no-img-element -- static screenshot inside a drawn frame
              <img src={slide.image} alt={slide.alt ?? ""} className="absolute inset-0 h-full w-full object-contain" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-paper-deep">
                <span className="text-micro uppercase text-red">(Video to come)</span>
              </div>
            )}
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_40%)]" />
          </div>
        </div>
      </div>
      {/* Contact shadow */}
      <div className="mx-auto mt-1 h-[clamp(10px,1.6vw,24px)] w-[86%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(30,30,28,0.22),rgba(30,30,28,0)_70%)] blur-[2px]" />
    </div>
  );
}

/** Makes a laptop a button when it has a full video or screenshot to open. */
function Clickable({ slide, onOpen, children }: { slide: LaptopSlide; onOpen: () => void; children: ReactNode }) {
  if (!slide.full && !slide.image) return <>{children}</>;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${slide.full ? "Play full video" : "View"}: ${slide.caption ?? "screen recording"}`}
      data-cursor="view"
      className="block w-full cursor-pointer text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-red"
    >
      {children}
    </button>
  );
}

function Caption({ slide, i, n }: { slide: LaptopSlide; i: number; n: number }) {
  return (
    <figcaption className="mt-3 text-center text-micro uppercase text-red">
      ({pad2(i + 1)} / {pad2(n)}){slide.caption ? ` ${slide.caption}` : ""}
      {(slide.full || slide.image) && <span className="ml-2 underline underline-offset-4">{slide.full ? "▶ Full video" : "View"}</span>}
    </figcaption>
  );
}

/** Full-screen player for a slide's complete recording (or its screenshot). Esc or × closes it. */
function Viewer({ slide, onClose }: { slide: LaptopSlide; onClose: () => void }) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    close.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.caption ?? "Video"}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[rgba(17,17,17,0.92)] p-4 md:p-10"
      onClick={onClose}
    >
      <button
        ref={close}
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 text-nav uppercase text-paper underline-offset-4 hover:underline md:right-8 md:top-6"
      >
        Close ×
      </button>
      <div className="w-full max-w-[1400px]" onClick={(e) => e.stopPropagation()}>
        {slide.full ? (
          <video src={slide.full} poster={slide.poster} aria-label={slide.alt} controls autoPlay playsInline className="max-h-[80vh] w-full bg-black" />
        ) : slide.image ? (
          // eslint-disable-next-line @next/next/no-img-element -- full-size screenshot
          <img src={slide.image} alt={slide.alt ?? ""} className="max-h-[80vh] w-full object-contain" />
        ) : null}
        {slide.caption && <p className="mt-3 text-micro uppercase text-paper">{slide.caption}</p>}
      </div>
    </div>
  );
}

/**
 * A row of laptops or tablets that moves only when the visitor slides it: swipe or trackpad
 * sideways, arrow keys, or the Previous / Next buttons. Each device snaps to the centre.
 * Reduced motion: no autoplay and no smooth scrolling.
 */
export function LaptopSlider({ slides, device = "laptop" }: { slides: LaptopSlide[]; device?: Device }) {
  const Screen = device === "tablet" ? Tablet : Laptop;
  const [open, setOpen] = useState<number | null>(null);
  const closeViewer = useCallback(() => setOpen(null), []);
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [reduce, setReduce] = useState(false);
  const n = slides.length;

  useEffect(() => {
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = row.current;
    if (!el) return;
    let frame = 0;
    // The active slide is the one whose centre is nearest the row's centre.
    const update = () => {
      frame = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let dist = Infinity;
      Array.from(el.children).forEach((c, i) => {
        const li = c as HTMLElement;
        const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        if (d < dist) [best, dist] = [i, d];
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (i: number) => {
    const el = row.current;
    const li = el?.children[Math.max(0, Math.min(n - 1, i))] as HTMLElement | undefined;
    if (!el || !li) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: reduce ? "auto" : "smooth" });
  };

  // Device width: laptops a little larger than tablets, capped on wide screens.
  const width = device === "tablet" ? "w-[86vw] md:w-[min(50vw,720px)]" : "w-[86vw] md:w-[min(60vw,864px)]";
  const edge = device === "tablet" ? "px-[7vw] md:px-[calc(50vw-min(25vw,360px))]" : "px-[7vw] md:px-[calc(50vw-min(30vw,432px))]";

  return (
    <div className="relative ml-[calc(50%-50vw)] w-screen py-6 md:py-10">
      <ul
        ref={row}
        tabIndex={0}
        aria-label={device === "tablet" ? "Videos, slide sideways" : "Screen recordings, slide sideways"}
        className={`no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:gap-[8vw] ${edge}`}
      >
        {slides.map((s, i) => (
          <li key={i} className={`${width} shrink-0 snap-center`}>
            <figure>
              <Clickable slide={s} onOpen={() => setOpen(i)}>
                <Screen slide={s} play={!reduce} />
              </Clickable>
              <Caption slide={s} i={i} n={n} />
            </figure>
          </li>
        ))}
      </ul>
      {n > 1 && (
        <div className="mt-5 flex items-center justify-center gap-8 text-micro uppercase text-red">
          <button
            type="button"
            onClick={() => go(active - 1)}
            disabled={active === 0}
            className="underline-offset-4 hover:underline disabled:opacity-30 disabled:hover:no-underline"
          >
            ← Previous
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            disabled={active === n - 1}
            className="underline-offset-4 hover:underline disabled:opacity-30 disabled:hover:no-underline"
          >
            Next →
          </button>
        </div>
      )}
      {open !== null && slides[open] && <Viewer slide={slides[open]!} onClose={closeViewer} />}
    </div>
  );
}
