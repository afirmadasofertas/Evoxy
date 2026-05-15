"use client";

import { useGsapReveal } from "@/hooks/useGsapReveal";

export default function CTA() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="contact"
      style={{
        padding: "100px 24px",
        background: "var(--primary)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-20%",
          right: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(255,153,51,0.06)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-30%",
          left: "-8%",
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "rgba(0,153,153,0.07)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="gsap-fade"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              position: "relative",
              width: 18,
              height: 18,
              display: "inline-block",
            }}
          >
            <span
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                background: "rgba(255,153,51,0.3)",
              }}
            />
            <span
              style={{
                position: "absolute",
                inset: 3,
                borderRadius: "50%",
                background: "var(--accent)",
              }}
            />
          </span>
          <span
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: "rgba(255,255,255,0.6)",
              letterSpacing: "0.02em",
            }}
          >
            Vamos conversar
          </span>
        </div>

        <h2
          className="gsap-fade"
          style={{
            fontSize: "clamp(32px, 4vw, 52px)",
            fontWeight: 400,
            color: "#fff",
            lineHeight: 1.15,
            marginBottom: 20,
          }}
        >
          Pronto para uma interface que{" "}
          <em style={{ fontStyle: "normal", color: "var(--accent)" }}>
            realmente converte?
          </em>
        </h2>

        <p
          className="gsap-fade"
          style={{
            fontSize: 16,
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.55)",
            marginBottom: 44,
          }}
        >
          Envie um briefing rápido ou agende uma conversa de 20 minutos. Sem
          compromisso, sem enrolação.
        </p>

        <div
          className="gsap-fade"
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="mailto:oi@evoxy.co"
            style={{
              background: "var(--accent)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 500,
              padding: "14px 32px",
              borderRadius: 999,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.transform =
                "translateY(-2px)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.transform = "translateY(0)")
            }
          >
            Enviar briefing
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>

          <a
            href="#"
            style={{
              background: "transparent",
              color: "rgba(255,255,255,0.7)",
              fontSize: 15,
              fontWeight: 500,
              padding: "14px 28px",
              borderRadius: 999,
              textDecoration: "none",
              border: "1px solid rgba(255,255,255,0.15)",
              transition: "border-color 0.2s ease, color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.4)";
              el.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.15)";
              el.style.color = "rgba(255,255,255,0.7)";
            }}
          >
            Agendar conversa
          </a>
        </div>
      </div>
    </section>
  );
}
