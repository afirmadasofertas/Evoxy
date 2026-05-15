"use client";

import { useState } from "react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

const faqs = [
  {
    q: "Quanto tempo leva para entregar uma landing page?",
    a: "Dependendo da complexidade, entre 7 e 20 dias úteis. Projetos com design system integrado ou múltiplas seções animadas podem levar um pouco mais. Sempre avisamos o prazo real antes de começar.",
  },
  {
    q: "Vocês trabalham com negócios de qualquer nicho?",
    a: "Temos mais experiência em beleza, saúde, moda, produto e serviços premium. Mas o método funciona para qualquer negócio que precise de uma presença digital estratégica e visualmente consistente.",
  },
  {
    q: "Como funciona o processo de revisão?",
    a: "Fazemos entregas em etapas — conceito, wireframe, design e desenvolvimento. Em cada etapa você pode solicitar ajustes. Incluímos duas rodadas de revisão por fase sem custo adicional.",
  },
  {
    q: "Vocês entregam o código ou apenas o design?",
    a: "Entregamos o código completo, em Next.js ou React, com tailwind e animações. Pode hospedar onde quiser — Vercel, Netlify ou servidor próprio.",
  },
  {
    q: "É possível contratar apenas o design sem o desenvolvimento?",
    a: "Sim. Podemos entregar os arquivos de design (Figma) com todos os tokens, componentes e especificações para o seu time de dev implementar.",
  },
  {
    q: "Como é feito o pagamento?",
    a: "50% para iniciar o projeto e 50% na entrega final. Para projetos maiores, dividimos em marcos conforme o andamento.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: "1px solid var(--border)",
        paddingBottom: 0,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: "24px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span
          style={{
            fontSize: 16,
            fontWeight: 500,
            color: "var(--primary)",
            lineHeight: 1.4,
          }}
        >
          {q}
        </span>
        <span
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            transition: "transform 0.2s ease, background 0.2s ease, color 0.2s ease",
            background: open ? "var(--primary)" : "transparent",
            color: open ? "#fff" : "var(--primary)",
            transform: open ? "rotate(45deg)" : "rotate(0)",
          } as React.CSSProperties}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </button>

      <div
        style={{
          maxHeight: open ? 200 : 0,
          overflow: "hidden",
          transition: "max-height 0.3s ease",
        }}
      >
        <p
          style={{
            fontSize: 14,
            lineHeight: 1.75,
            color: "var(--muted)",
            paddingBottom: 24,
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const ref = useGsapReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="faq"
      style={{
        padding: "100px 24px",
        background: "var(--card)",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div className="gsap-fade" style={{ marginBottom: 56 }}>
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
              Dúvidas frequentes
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 400,
              color: "var(--primary)",
              lineHeight: 1.2,
            }}
          >
            Perguntas comuns.
          </h2>
        </div>

        <div className="gsap-fade">
          {faqs.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
