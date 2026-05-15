"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Drive Lenis via GSAP ticker (single RAF loop, no conflicts)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Keep ScrollTrigger in sync with Lenis scroll position
    lenis.on("scroll", ScrollTrigger.update);

    // Recalculate all trigger positions after images/fonts settle
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    // Also refresh after a short delay for late-loading assets
    const t = setTimeout(() => ScrollTrigger.refresh(), 800);

    return () => {
      lenis.destroy();
      lenis.off("scroll", ScrollTrigger.update);
      window.removeEventListener("load", onLoad);
      clearTimeout(t);
    };
  }, []);
}
