"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cols = footerRef.current?.querySelectorAll(".footer-col");
      if (cols) {
        gsap.fromTo(
          Array.from(cols),
          { opacity: 0, y: 20, filter: "blur(4px)" },
          {
            opacity: 1, y: 0, filter: "blur(0px)",
            duration: 0.75, ease: "power2.out", stagger: 0.1,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      const bar = footerRef.current?.querySelector(".footer-bar");
      if (bar) {
        gsap.fromTo(
          bar,
          { opacity: 0 },
          {
            opacity: 1, duration: 0.7, ease: "power2.out", delay: 0.45,
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{
        background: "var(--bg)",
        paddingTop: 80,
        paddingBottom: 20,
        borderTop: "1px solid var(--border)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 2fr",
            gap: 40,
            marginBottom: 50,
          }}
          className="footer-grid"
        >
          {/* Logo */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <Image
              src="/images/logoevoxy.svg"
              alt="Evoxy"
              width={80}
              height={21}
              style={{ marginBottom: 14 }}
            />
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.65, maxWidth: 220 }}>
              Strategic design for businesses that need to look professional and convert more.
            </p>
          </div>

          {/* Services */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, color: "var(--primary)" }}>
              Services
            </h4>
            <ul style={{ listStyle: "none" }}>
              {["Landing pages", "Design system", "UI/UX", "Performance"].map((item) => (
                <li key={item} style={{ marginBottom: 12 }}>
                  <a
                    href="#"
                    style={{ color: "var(--muted)", textDecoration: "none", fontSize: 14, transition: "color 0.25s ease" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--primary)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--muted)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 20, fontSize: 15, color: "var(--primary)" }}>
              Company
            </h4>
            <ul style={{ listStyle: "none" }}>
              {["About", "Portfolio", "Process", "Contact"].map((item) => (
                <li key={item} style={{ marginBottom: 12 }}>
                  <a
                    href="#"
                    style={{ color: "var(--muted)", textDecoration: "none", fontSize: 14, transition: "color 0.25s ease" }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--primary)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--muted)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col" style={{ opacity: 0 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 8, fontSize: 15, color: "var(--primary)" }}>
              Newsletter
            </h4>
            <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 16, lineHeight: 1.6 }}>
              Content on design, conversion and digital trends.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <input
                type="email"
                placeholder="Your email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flexGrow: 1,
                  border: "1px solid var(--border)",
                  background: "#fff",
                  outline: "none",
                  padding: "12px 16px",
                  borderRadius: 10,
                  fontSize: 14,
                  color: "var(--primary)",
                  fontFamily: "inherit",
                  transition: "border-color 0.25s ease",
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,0.02)",
                }}
                onFocus={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--muted)")}
                onBlur={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")}
              />
              <button
                style={{
                  background: "var(--primary)",
                  color: "#fff",
                  border: "none",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 14,
                  padding: "12px 22px",
                  borderRadius: 10,
                  fontFamily: "inherit",
                  whiteSpace: "nowrap",
                  transition: "transform 0.3s cubic-bezier(0.34,1.4,0.64,1), opacity 0.2s ease",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.transform = "translateY(-2px)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.transform = "translateY(0)")}
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="footer-bar"
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: 24,
            paddingBottom: 8,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontSize: 13,
            color: "var(--muted)",
            opacity: 0,
          }}
        >
          <span>© {year} Evoxy. All rights reserved.</span>
          <span>Made with care for every detail.</span>
        </div>
      </div>
    </footer>
  );
}
