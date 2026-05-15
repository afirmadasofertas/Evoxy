"use client";

import { useRef } from "react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const services = [
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: "Landing pages",
    desc: "Páginas de alta conversão, com estrutura estratégica, copy focado e animações que guiam o usuário até o CTA.",
    tag: "Mais pedido",
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
    title: "Design system",
    desc: "Tokens de cor, tipografia, componentes e padrões visuais que garantem consistência em todos os pontos de contato.",
    tag: null,
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
    title: "UI/UX completo",
    desc: "Do wireframe ao componente final — pesquisa, prototipagem, testes e entrega de código pronto para produção.",
    tag: null,
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Performance & SEO",
    desc: "Otimização técnica para que sua interface carregue rápido, ranqueie bem e entregue uma experiência fluida.",
    tag: null,
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path d="M12 18h.01" />
      </svg>
    ),
    title: "Mobile-first",
    desc: "Toda interface entregue com atenção especial à experiência mobile — onde a maioria do seu público está.",
    tag: null,
  },
  {
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: "Branding visual",
    desc: "Identidade visual coerente: paleta, tipografia, logo e linguagem visual que comunica quem você é antes das palavras.",
    tag: null,
  },
];

export default function Services() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="services"
      style={{
        padding: "100px 24px",
        background: "var(--bg)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div className="gsap-fade" style={{ marginBottom: 64 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 20,
            }}
          >
            <span className="kicker-dot" />
            <span
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--teal)",
                letterSpacing: "0.02em",
              }}
            >
              O que entregamos
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 400,
              color: "var(--primary)",
              lineHeight: 1.2,
              maxWidth: 540,
            }}
          >
            Tudo que seu negócio precisa para{" "}
            <span style={{ color: "var(--accent)" }}>aparecer bem</span> online.
          </h2>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}
          className="services-grid"
        >
          {services.map((s, i) => (
            <div
              key={i}
              className="gsap-fade hover-lift"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: "28px 28px 32px",
                position: "relative",
                cursor: "default",
              }}
            >
              {s.tag && (
                <span
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    background: "rgba(255,153,51,0.1)",
                    color: "var(--accent)",
                    fontSize: 11,
                    fontWeight: 600,
                    padding: "3px 10px",
                    borderRadius: 999,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.tag}
                </span>
              )}

              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: "rgba(0,153,153,0.07)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--teal)",
                  marginBottom: 20,
                }}
              >
                {s.icon}
              </div>

              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: "var(--primary)",
                  marginBottom: 10,
                }}
              >
                {s.title}
              </h3>
              <p
                style={{
                  fontSize: 14,
                  lineHeight: 1.65,
                  color: "var(--muted)",
                }}
              >
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
