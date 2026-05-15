"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE      = "power3.out";
const EASE_SOFT = "power2.out";

export function useGsapReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {

      // ── fade-up with subtle blur ──────────────────────────────
      el.querySelectorAll(".gsap-fade").forEach((target, i) => {
        gsap.fromTo(
          target,
          { opacity: 0, y: 22, filter: "blur(5px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.9, ease: EASE, delay: i * 0.05,
            scrollTrigger: {
              trigger: target,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── fade from left ────────────────────────────────────────
      el.querySelectorAll(".gsap-fade-left").forEach((target) => {
        gsap.fromTo(
          target,
          { opacity: 0, x: -24, filter: "blur(4px)" },
          {
            opacity: 1, x: 0, filter: "blur(0px)",
            duration: 0.9, ease: EASE,
            scrollTrigger: {
              trigger: target, start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── fade from right ───────────────────────────────────────
      el.querySelectorAll(".gsap-fade-right").forEach((target) => {
        gsap.fromTo(
          target,
          { opacity: 0, x: 24, filter: "blur(4px)" },
          {
            opacity: 1, x: 0, filter: "blur(0px)",
            duration: 0.9, ease: EASE,
            scrollTrigger: {
              trigger: target, start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── scale reveal (cards) ──────────────────────────────────
      el.querySelectorAll(".gsap-scale").forEach((target, i) => {
        gsap.fromTo(
          target,
          { opacity: 0, scale: 0.97, y: 14 },
          {
            opacity: 1, scale: 1, y: 0,
            duration: 0.85, ease: EASE, delay: i * 0.1,
            scrollTrigger: {
              trigger: target, start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── staggered children ────────────────────────────────────
      el.querySelectorAll(".gsap-stagger").forEach((parent) => {
        const children = Array.from(parent.children);
        gsap.fromTo(
          children,
          { opacity: 0, y: 18, filter: "blur(3px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.75, ease: EASE_SOFT, stagger: 0.12,
            scrollTrigger: {
              trigger: parent, start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

    }, el);

    return () => ctx.revert();
  }, []);

  return ref;
}
