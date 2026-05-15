"use client";

/**
 * WordReveal — splits text into words or chars, each revealed with a staggered
 * blur + slide animation.
 *
 * All initial-hidden state and final-revealed state is set via INLINE STYLES
 * directly in JavaScript — zero dependency on CSS class cascades, no FOUC risk,
 * works 100% with Lenis or any scroll setup.
 *
 * IntersectionObserver triggers the reveal; styles transition automatically
 * via the inline `transition` property set on each inner span.
 */

import {
  useRef,
  useState,
  useEffect,
  useCallback,
  type ElementType,
  type CSSProperties,
} from "react";

interface WordRevealProps {
  children: string;
  as?: ElementType;
  mode?: "words" | "chars";
  style?: CSSProperties;
  className?: string;
  /** Delay between tokens in seconds */
  stagger?: number;
  /** Base delay before first token in seconds */
  delay?: number;
  /** IntersectionObserver threshold 0–1 (default 0.15) */
  threshold?: number;
  /** If true, fires immediately on mount instead of waiting for scroll */
  immediate?: boolean;
}

export default function WordReveal({
  children,
  as: Tag = "p",
  mode = "words",
  style,
  className,
  stagger = 0.055,
  delay = 0,
  threshold = 0.15,
  immediate = false,
}: WordRevealProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [revealed, setReveal] = useState(false);

  const reveal = useCallback(() => setReveal(true), []);

  useEffect(() => {
    if (immediate) {
      // Fire after first paint so the hidden state is visible for at least one frame
      const raf = requestAnimationFrame(() => reveal());
      return () => cancelAnimationFrame(raf);
    }

    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate, threshold, reveal]);

  const tokens: string[] =
    mode === "chars" ? Array.from(children) : children.split(" ");

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={rootRef as any} style={style} className={className}>
      {tokens.map((token, i) => {
        // In chars mode, render space tokens as a plain spacer — not animated —
        // because a space inside an inline-block collapses and shows no gap.
        if (mode === "chars" && token === " ") {
          return (
            <span key={i} style={{ display: "inline-block", width: "0.3em" }} />
          );
        }

        return (
          <span
            key={i}
            style={{
              display:     "inline-block",
              overflow:    "hidden",
              lineHeight:  "inherit",
              // Extra room so descenders aren't clipped when line wraps
              paddingBottom: "0.08em",
              marginRight:
                mode === "words" && i < tokens.length - 1 ? "0.28em" : undefined,
            }}
          >
            <span
              style={{
                display: "inline-block",
                // ── Hidden state (also serves as initial SSR state) ──
                opacity:   revealed ? 1 : 0,
                transform: revealed ? "translateY(0%)" : "translateY(110%)",
                filter:    revealed ? "blur(0px)" : "blur(8px)",
                // ── Transition (inline, guaranteed to apply) ──
                transition: revealed
                  ? [
                      `opacity 0.65s ${delay + i * stagger}s cubic-bezier(0.16,1,0.3,1)`,
                      `transform 0.65s ${delay + i * stagger}s cubic-bezier(0.16,1,0.3,1)`,
                      `filter 0.55s ${delay + i * stagger}s ease`,
                    ].join(", ")
                  : "none",
              }}
            >
              {token}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
