import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { sectionId } from "@/lib/section-id";
import { tuyaText } from "./tuya-font";

/**
 * Sets chosen words (a project's `displayWords`, e.g. Preludio / Interludio / Coda) in Tuya
 * wherever they appear inside `children`, in capitals at the size of the surrounding text, each
 * linking to the section headed by that word.
 */
export function withDisplayWords(children: ReactNode, words: readonly string[] | undefined): ReactNode {
  if (!words?.length) return children;
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  const walk = (node: ReactNode): ReactNode => {
    if (typeof node === "string") {
      const parts = node.split(re);
      if (parts.length === 1) return node;
      return parts.map((part, i) =>
        i % 2 === 1 ? (
          // Each display word is also a link down to its own section (## Preludio → #preludio).
          <a
            key={i}
            href={`#${sectionId(part)}`}
            className={`${tuyaText} uppercase underline decoration-1 underline-offset-4 hover:decoration-2`}
          >
            {part}
          </a>
        ) : (
          part
        ),
      );
    }
    if (Array.isArray(node)) return Children.map(node, walk);
    if (isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined) {
      return cloneElement(node as ReactElement<{ children?: ReactNode }>, undefined, walk(node.props.children));
    }
    return node;
  };
  return walk(children);
}

/** True when a heading's text is exactly one of the display words. */
export function isDisplayWord(children: ReactNode, words: readonly string[] | undefined) {
  return typeof children === "string" && !!words?.includes(children.trim());
}
