"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Indents its content so it starts at the same x as the element with id `target` (e.g. a
 * right-aligned section label), on desktop. Re-measures on resize.
 */
export function AlignWith({ target, className = "", children }: { target: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [indent, setIndent] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      const t = document.getElementById(target);
      if (!el || !t || window.innerWidth < 768) return setIndent(0);
      // Measure the label's text, not its full grid cell.
      const range = document.createRange();
      range.selectNodeContents(t);
      const left = range.getBoundingClientRect().left;
      setIndent(Math.max(0, Math.round(left - el.parentElement!.getBoundingClientRect().left)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [target]);
  return (
    <div ref={ref} className={className} style={{ paddingLeft: indent }}>
      {children}
    </div>
  );
}
