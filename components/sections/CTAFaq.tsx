"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import WordReveal from "@/components/ui/WordReveal";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "How long does it take to deliver a landing page?",
    a: "Depending on complexity, between 3 and 7 business days. Projects with an integrated design system or multiple animated sections may take a little longer. We always share the real timeline before we start.",
  },
  {
    q: "Do you work with businesses in any niche?",
    a: "We have the most experience in beauty, health, fashion, products and premium services. But the method works for any business that needs a strategic and visually consistent digital presence.",
  },
  {
    q: "How does the revision process work?",
    a: "We deliver in stages — concept, wireframe, design and development. At each stage you can request adjustments. We include two rounds of revisions per phase at no extra cost.",
  },
  {
    q: "Do you deliver the code or just the design?",
    a: "We deliver the full code in Next.js or React, with Tailwind and animations. You can host it anywhere — Vercel, Netlify or your own server.",
  },
  {
    q: "How does payment work?",
    a: "50% to kick off the project and 50% on final delivery. For larger projects we split into milestones as we progress.",
  },
];

/* ── Smooth accordion via CSS grid-rows trick ──────────────── */
function FAQItem({
  q, a, defaultOpen, delay,
}: {
  q: string; a: string; defaultOpen?: boolean; delay: number;
}) {
  const [open, setOpen] = useState(!!defaultOpen);

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: "#fff",
        border: `1px solid ${open ? "#d8d8d8" : "#f0f0f0"}`,
        borderRadius: 10,
        padding: "16px 18px",
        cursor: "pointer",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: open
          ? "0 4px 16px rgba(0,0,0,0.06)"
          : "0 2px 6px rgba(0,0,0,0.02)",
        // stagger via animationDelay on mount
        animationDelay: `${delay}ms`,
      }}
      onMouseEnter={(e) => {
        if (!open)
          (e.currentTarget as HTMLElement).style.borderColor = "#e0e0e0";
      }}
      onMouseLeave={(e) => {
        if (!open)
          (e.currentTarget as HTMLElement).style.borderColor = "#f0f0f0";
      }}
    >
      {/* Question row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          fontSize: 14,
          fontWeight: 400,
          color: "var(--primary)",
          lineHeight: 1.4,
        }}
      >
        <span>{q}</span>

        {/* Rotating + icon */}
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: "50%",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            background: open ? "var(--primary)" : "transparent",
            color: open ? "#fff" : "var(--muted)",
            transform: open ? "rotate(45deg)" : "rotate(0deg)",
            transition:
              "transform 0.4s cubic-bezier(0.34,1.4,0.64,1), background 0.3s ease, color 0.3s ease",
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </div>

      {/* Animated answer — grid-rows trick: no reflow, silky smooth */}
      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.38s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <p
            style={{
              marginTop: 12,
              fontSize: 14,
              color: "var(--muted)",
              lineHeight: 1.7,
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(-4px)",
              transition: "opacity 0.3s ease 0.05s, transform 0.3s ease 0.05s",
            }}
          >
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Section ───────────────────────────────────────────────── */
export default function CTAFaq() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const faqColRef = useRef<HTMLDivElement>(null);
  const faqHeaderRef = useRef<HTMLDivElement>(null);
  const faqItemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA card — slides from left with blur
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, x: -32, filter: "blur(8px)" },
        {
          opacity: 1, x: 0, filter: "blur(0px)",
          duration: 1.0, ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // FAQ header — fades up
      gsap.fromTo(
        faqHeaderRef.current,
        { opacity: 0, y: 16, filter: "blur(4px)" },
        {
          opacity: 1, y: 0, filter: "blur(0px)",
          duration: 0.8, ease: "power3.out", delay: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // FAQ items — stagger from right
      if (faqItemsRef.current) {
        const items = Array.from(faqItemsRef.current.children);
        gsap.fromTo(
          items,
          { opacity: 0, x: 20, filter: "blur(3px)" },
          {
            opacity: 1, x: 0, filter: "blur(0px)",
            duration: 0.65, ease: "power2.out",
            stagger: 0.1, delay: 0.25,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{ padding: "80px 24px", background: "var(--bg)" }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 30,
          alignItems: "stretch",
        }}
        className="ctafaq-grid"
      >
        {/* ── Left: CTA gradient card ── */}
        <div
          ref={cardRef}
          className="c5-animated-gradient"
          style={{
            borderRadius: 24,
            padding: "80px 40px",
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            opacity: 0,
          }}
        >
          <WordReveal
            as="h2"
            mode="words"
            stagger={0.07}
            style={{
              fontSize: "clamp(32px, 3.5vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.1,
              marginBottom: 16,
              letterSpacing: "-0.02em",
            }}
          >
            {"Ready for an interface that converts?"}
          </WordReveal>
          <p
            style={{
              fontSize: 15,
              marginBottom: 32,
              fontWeight: 400,
              opacity: 0.88,
              maxWidth: 340,
              lineHeight: 1.6,
            }}
          >
            Send a quick brief or schedule a 20-minute call. No commitment, no fluff.
          </p>
          <a
            href="mailto:oi@evoxy.co"
            style={{
              background: "var(--teal)",
              color: "#fff",
              fontWeight: 500,
              border: "none",
              fontSize: 15,
              padding: "14px 32px",
              borderRadius: 999,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* ── Right: FAQ ── */}
        <div
          ref={faqColRef}
          style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 0 }}
        >
          <div ref={faqHeaderRef} style={{ marginBottom: 20, opacity: 0 }} className="faq-header">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span className="kicker-dot" />
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--teal)", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                FAQ
              </span>
            </div>
            <WordReveal
              as="h2"
              mode="chars"
              stagger={0.03}
              style={{ fontSize: "clamp(22px, 2.5vw, 32px)", fontWeight: 400, color: "var(--primary)", lineHeight: 1.2 }}
            >
              {"Common questions."}
            </WordReveal>
          </div>

          <div ref={faqItemsRef} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} defaultOpen={i === 0} delay={i * 60} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
