"use client";

import Image from "next/image";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import WordReveal from "@/components/ui/WordReveal";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "A focused conversation to understand your business, audience and conversion goal. No endless forms.",
    img: "/images/card1.webp",
  },
  {
    num: "02",
    title: "Design & development",
    desc: "We work in short sprints with iterative reviews. You follow the progress and approve each step.",
    img: "/images/card2.webp",
  },
  {
    num: "03",
    title: "Delivery & support",
    desc: "Clean, documented code ready for your team. With post-delivery support to make sure everything works.",
    img: "/images/card3.webp",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header kicker fades up with blur
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 16, filter: "blur(5px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 88%", toggleActions: "play none none none" },
        }
      );

      // Cards: y + filter entrance (no opacity, so WordReveal inside is unblocked)
      if (cardsRef.current) {
        gsap.fromTo(
          Array.from(cardsRef.current.children),
          { y: 32, filter: "blur(7px)" },
          {
            y: 0, filter: "blur(0px)",
            duration: 0.9, ease: "power3.out",
            stagger: 0.14,
            scrollTrigger: { trigger: cardsRef.current, start: "top 88%", toggleActions: "play none none none" },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how"
      style={{ padding: "60px 24px 100px", background: "var(--bg)" }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>

        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: 64, opacity: 0 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <span className="kicker-dot" />
            <span style={{ fontSize: 13, fontWeight: 500, color: "var(--teal)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              The Process
            </span>
          </div>
          <WordReveal
            as="h2"
            mode="words"
            stagger={0.07}
            style={{
              fontSize: "clamp(28px, 3vw, 44px)",
              fontWeight: 400,
              color: "var(--primary)",
              lineHeight: 1.2,
              maxWidth: 560,
              margin: "0 auto",
            }}
          >
            {"Simple, fast and straight to the point."}
          </WordReveal>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}
          className="how-cards"
        >
          {steps.map((step, i) => (
            <div
              key={i}
              className="hover-lift"
              style={{
                background: "transparent",
                border: "1px solid #EBEBEB",
                borderRadius: 20,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Image */}
              <div style={{ padding: "24px 24px 0", display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
                <Image
                  src={step.img}
                  alt={step.title}
                  width={720}
                  height={523}
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: 10 }}
                />
              </div>

              {/* Text */}
              <div style={{ padding: "20px 24px 24px" }}>
                {/* Step number */}
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)", letterSpacing: "0.08em", marginBottom: 8 }}>
                  {step.num}
                </div>

                {/* Title — char by char, trigger on each card */}
                <WordReveal
                  as="h3"
                  mode="chars"
                  stagger={0.03}
                  delay={i * 0.1}
                  style={{ fontSize: 18, fontWeight: 600, color: "var(--primary)", marginBottom: 10 }}
                >
                  {step.title}
                </WordReveal>

                {/* Description — word by word */}
                <WordReveal
                  as="p"
                  mode="words"
                  stagger={0.03}
                  delay={i * 0.1 + 0.25}
                  style={{ fontSize: 14, lineHeight: 1.7, color: "var(--muted)" }}
                >
                  {step.desc}
                </WordReveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
