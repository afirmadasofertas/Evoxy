"use client";

import { useRef, useEffect, useState } from "react";
import WordReveal from "@/components/ui/WordReveal";

const BG_DARK = "#0b2f3b";
const BG_LIGHT = "#f7f9fa";

const videos = [
  {
    id: "9a3f1b5b23f6c8b5dfef90ba51fe6ff7",
    quote: "I was truly delighted with the result. Beautiful and elegant page.",
    name: "Evoxy Client",
    tags: ["PMU Artist", "Lash", "Brow"],
  },
  {
    id: "56521f378db2f27b4becab78536dd087",
    quote: "It exceeded all my expectations. Professional from start to finish.",
    name: "Evoxy Client",
    tags: ["Lash Artist", "Beauty"],
  },
];

const BASE = "https://customer-siyy2ilzb5oakkgv.cloudflarestream.com";

function VideoCard({
  id,
  quote,
  name,
  tags,
  dark,
}: typeof videos[0] & { dark: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Colors driven by `dark` prop (changed inline → no CSS dependency)
  const quoteColor = dark ? "rgba(255,255,255,0.88)" : "rgba(11,47,59,0.75)";
  const nameColor  = dark ? "#ffffff" : "rgba(11,47,59,0.9)";
  const tagColor   = dark ? "rgba(255,255,255,0.6)" : "rgba(11,47,59,0.5)";
  const tagBorder  = dark ? "rgba(255,255,255,0.25)" : "rgba(11,47,59,0.2)";

  function handlePlay() {
    if (playing) return;
    // Set src synchronously inside the click handler so the browser
    // preserves the user-gesture context → audio plays without being blocked
    if (iframeRef.current) {
      iframeRef.current.src =
        `${BASE}/${id}/iframe?autoplay=1&muted=false&controls=1&loop=false`;
    }
    setPlaying(true);
  }

  return (
    <div>
      <div
        style={{
          position: "relative",
          paddingBottom: "133.33%",
          borderRadius: 18,
          overflow: "hidden",
          background: "#071824",
          cursor: playing ? "default" : "pointer",
        }}
        onClick={handlePlay}
      >
        <iframe
          ref={iframeRef}
          src={`${BASE}/${id}/iframe?autoplay=0&muted=false&controls=0&loop=false`}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            border: "none",
          }}
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          allowFullScreen
          loading="lazy"
          title={name}
        />
        {!playing && (
          <>
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.35) 0%, transparent 55%)",
                pointerEvents: "none",
              }}
            />
            <div
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: `translate(-50%, -50%) scale(${hovered ? 1.12 : 1})`,
                transition: "transform 0.35s cubic-bezier(0.34,1.4,0.64,1)",
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: "rgba(255,255,255,0.18)",
                backdropFilter: "blur(14px)",
                WebkitBackdropFilter: "blur(14px)",
                border: "1.5px solid rgba(255,255,255,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="#fff"
                style={{ marginLeft: 3 }}
              >
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </div>
          </>
        )}
      </div>

      {/* Text — colors driven inline by `dark` prop, transition on each element */}
      <div style={{ marginTop: 20, paddingLeft: 4 }}>
        <p
          style={{
            fontSize: 15,
            lineHeight: 1.55,
            marginBottom: 12,
            color: quoteColor,
            transition: "color 0.9s ease",
          }}
        >
          &ldquo;{quote}&rdquo;
        </p>
        <p
          style={{
            fontSize: 13,
            fontWeight: 600,
            marginBottom: 10,
            color: nameColor,
            transition: "color 0.9s ease",
          }}
        >
          {name}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 12,
                borderRadius: 999,
                padding: "4px 12px",
                border: `1px solid ${tagBorder}`,
                color: tagColor,
                transition: "color 0.9s ease, border-color 0.9s ease",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef  = useRef<HTMLElement>(null);
  const overlayRef  = useRef<HTMLDivElement>(null);
  const leftRef     = useRef<HTMLDivElement>(null);
  const rightRef    = useRef<HTMLDivElement>(null);

  // `dark` state drives VideoCard colors — changes when section intersects viewport
  const [dark, setDark] = useState(false);

  // ── Background transition via IntersectionObserver ──────────────
  useEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;
    if (!section || !overlay) return;

    // Set overlay transition once (inline style, guaranteed)
    overlay.style.transition = "opacity 1s cubic-bezier(0.4,0,0.2,1)";

    const observer = new IntersectionObserver(
      (entries) => {
        const isDark = entries[0].isIntersecting;
        overlay.style.opacity = isDark ? "0" : "1";
        setDark(isDark);
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // ── Card entrance animation ──────────────────────────────────────
  useEffect(() => {
    const left  = leftRef.current;
    const right = rightRef.current;
    if (!left || !right) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          left.style.transition =
            "opacity 1s ease, transform 1s cubic-bezier(0.16,1,0.3,1), filter 0.8s ease";
          right.style.transition =
            "opacity 1s 0.15s ease, transform 1s 0.15s cubic-bezier(0.16,1,0.3,1), filter 0.8s 0.15s ease";

          left.style.opacity   = "1";
          left.style.transform = "translateY(0px)";
          left.style.filter    = "blur(0px)";

          right.style.opacity   = "1";
          right.style.transform = "translateY(0px)";
          right.style.filter    = "blur(0px)";

          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(left);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      style={{
        position: "relative",
        background: BG_DARK,
        padding: "120px 40px",
      }}
    >
      {/* White overlay — fades out via inline style when section enters viewport */}
      <div
        ref={overlayRef}
        style={{
          position: "absolute",
          inset: 0,
          background: BG_LIGHT,
          opacity: 1,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div style={{ marginBottom: 64 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 16,
            }}
          >
            <span className="kicker-dot" />
            <span
              style={{
                fontSize: 12,
                fontWeight: 500,
                color: dark ? "rgba(255,255,255,0.6)" : "var(--teal)",
                transition: "color 0.9s ease",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Clients
            </span>
          </div>
          <WordReveal
            as="h2"
            mode="words"
            stagger={0.08}
            style={{
              fontSize: "clamp(32px, 4vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              color: dark ? "#ffffff" : "#0b2f3b",
              transition: "color 0.9s ease",
            }}
          >
            {"Results that speak for themselves."}
          </WordReveal>
        </div>

        {/* Staggered grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 28,
            alignItems: "start",
          }}
          className="video-grid"
        >
          <div
            ref={leftRef}
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              filter: "blur(8px)",
            }}
          >
            <VideoCard {...videos[0]} dark={dark} />
          </div>
          <div
            ref={rightRef}
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              filter: "blur(8px)",
              marginTop: 100,
            }}
            className="video-right-card"
          >
            <VideoCard {...videos[1]} dark={dark} />
          </div>
        </div>
      </div>
    </section>
  );
}
