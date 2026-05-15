"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import PanoramaCarousel from "@/components/ui/PanoramaCarousel";
import WordReveal from "@/components/ui/WordReveal";

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.1,
      });

      // Logo — drops in gently from above with blur
      tl.fromTo(
        ".hero-logo",
        { opacity: 0, y: -10, filter: "blur(6px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8 }
      )
      // Title — rises clean, blur dissolves
      .fromTo(
        ".hero-title",
        { opacity: 0, y: 20, filter: "blur(6px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.0 },
        "-=0.4"
      )
      // Subtitle — softer, slightly after
      .fromTo(
        ".hero-sub",
        { opacity: 0, y: 14, filter: "blur(4px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85 },
        "-=0.55"
      )
      // CTA — scales up from 0.96, clean
      .fromTo(
        ".hero-cta",
        { opacity: 0, y: 10, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7 },
        "-=0.5"
      )
      // Carousel — last, sweeps up from below
      .fromTo(
        ".hero-carousel",
        { opacity: 0, y: 36, filter: "blur(8px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1 },
        "-=0.35"
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="hero"
      style={{
        background: "var(--bg)",
        paddingTop: 72,
        paddingBottom: 0,
        overflow: "visible",
      }}
    >
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          padding: "0 24px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Logo */}
        <div className="hero-logo" style={{ marginBottom: 40, opacity: 0 }}>
          <Image
            src="/images/logoevoxy.svg"
            alt="Evoxy"
            width={96}
            height={25}
            priority
          />
        </div>

        {/* Headline — word by word, driven by hero GSAP timeline */}
        <h1
          className="hero-title"
          style={{
            fontSize: "clamp(32px, 5vw, 50px)",
            fontWeight: 400,
            lineHeight: 1.12,
            color: "var(--primary)",
            marginBottom: 20,
            opacity: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Your website is making you look{" "}
          <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
            amateur.
          </em>
        </h1>

        {/* Subtext — word reveal on load */}
        <div
          className="hero-sub"
          style={{
            fontSize: 18,
            fontWeight: 400,
            lineHeight: 1.65,
            color: "var(--muted)",
            marginBottom: 40,
            maxWidth: 540,
            opacity: 0,
          }}
        >
          <WordReveal
            as="p"
            mode="words"
            stagger={0.038}
            delay={0.9}
            immediate
            style={{ margin: 0, fontSize: "inherit", lineHeight: "inherit", color: "inherit" }}
          >
            {"We build websites for PMU, lash and brow artists that turn visitors into real conversions."}
          </WordReveal>
        </div>

        {/* CTA */}
        <a
          className="hero-cta"
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "var(--accent)",
            color: "#fff",
            fontSize: 16,
            fontWeight: 500,
            padding: "14px 32px",
            borderRadius: 999,
            textDecoration: "none",
            marginBottom: 64,
            opacity: 0,
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.transform = "translateY(-3px) scale(1.02)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(1)")
          }
        >
          Book a Free Analysis
          <svg
            width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Carousel */}
      <div className="hero-carousel hero-carousel-wrap" style={{ opacity: 0, paddingBottom: 80 }}>
        <PanoramaCarousel />
      </div>
    </section>
  );
}
