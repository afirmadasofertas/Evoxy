"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Work",    href: "#hero"         },
  { label: "Process", href: "#how"          },
  { label: "Clients", href: "#testimonials" },
  { label: "FAQ",     href: "#contact"      },
];

export default function FloatingNav() {
  const [isMobile,    setIsMobile]    = useState(false);
  const [visible,     setVisible]     = useState(false);
  const [active,      setActive]      = useState("#hero");
  const [activeLabel, setActiveLabel] = useState("Work");
  const [labelKey,    setLabelKey]    = useState(0);
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);

  // ── Breakpoint detection ─────────────────────────────────────
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // ── Show only after hero scrolls out of view ─────────────────
  useEffect(() => {
    const hero = document.querySelector("#hero") as HTMLElement | null;
    if (!hero) return;
    const obs = new IntersectionObserver(
      ([e]) => setVisible(!e.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(hero);
    return () => obs.disconnect();
  }, []);

  // ── Background intensity on scroll ──────────────────────────
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // ── Active section tracker ───────────────────────────────────
  useEffect(() => {
    const entries = LINKS.map(({ href, label }) => ({
      el: document.querySelector(href) as HTMLElement | null,
      href,
      label,
    })).filter(({ el }) => !!el);

    let current = "#hero";

    const obs = new IntersectionObserver(
      (ioEntries) => {
        ioEntries.forEach((e) => {
          if (e.isIntersecting) {
            const found = entries.find((s) => s.el === e.target);
            if (found && found.href !== current) {
              current = found.href;
              setActive(found.href);
              setActiveLabel(found.label);
              setLabelKey((k) => k + 1);
            }
          }
        });
      },
      { threshold: 0.3 }
    );
    entries.forEach(({ el }) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // ── Lock body scroll when menu open ─────────────────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => { if (!isMobile) setMenuOpen(false); }, [isMobile]);

  const close = useCallback(() => setMenuOpen(false), []);

  /* Shared pill base ─────────────────────────────────────────── */
  const pillBase: React.CSSProperties = {
    position:             "fixed",
    top:                  20,
    left:                 "50%",
    transform:            `translateX(-50%) translateY(${visible ? "0px" : "-18px"})`,
    opacity:              visible ? 1 : 0,
    pointerEvents:        visible ? "auto" : "none",
    zIndex:               1000,
    display:              "flex",
    alignItems:           "center",
    borderRadius:         999,
    background:           scrolled ? "rgba(247,249,250,0.95)" : "rgba(247,249,250,0.82)",
    backdropFilter:       "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    border:               "1px solid rgba(11,47,59,0.09)",
    boxShadow:            scrolled
      ? "0 8px 32px rgba(11,47,59,0.11), 0 1px 0 rgba(255,255,255,0.7) inset"
      : "0 4px 20px rgba(11,47,59,0.07), 0 1px 0 rgba(255,255,255,0.6) inset",
    transition:
      "opacity 0.55s cubic-bezier(0.16,1,0.3,1), transform 0.55s cubic-bezier(0.16,1,0.3,1), background 0.4s ease, box-shadow 0.4s ease",
    whiteSpace: "nowrap",
  };

  /* ── DESKTOP ──────────────────────────────────────────────── */
  if (!isMobile) {
    return (
      <nav style={{ ...pillBase, gap: 4, padding: "8px 10px 8px 16px" }}>
        <a href="#hero" style={{ display: "flex", alignItems: "center", marginRight: 8, flexShrink: 0 }}>
          <Image src="/images/logoevoxy.svg" alt="Evoxy" width={64} height={17} />
        </a>

        <span style={{
          display: "block", width: 1, height: 16,
          background: "rgba(11,47,59,0.12)", marginRight: 4, flexShrink: 0,
        }} />

        {LINKS.map(({ label, href }) => {
          const isActive = active === href;
          return (
            <a
              key={href}
              href={href}
              style={{
                fontSize:       13,
                fontWeight:     isActive ? 600 : 400,
                color:          isActive ? "var(--primary)" : "var(--muted)",
                textDecoration: "none",
                padding:        "6px 12px",
                borderRadius:   999,
                background:     isActive ? "rgba(11,47,59,0.06)" : "transparent",
                transition:     "color 0.25s ease, background 0.25s ease",
              }}
              onMouseEnter={(e) => {
                if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                if (!isActive) (e.currentTarget as HTMLElement).style.color = "var(--muted)";
              }}
            >
              {label}
            </a>
          );
        })}

        <a
          href="#contact"
          style={{
            marginLeft: 6, fontSize: 13, fontWeight: 500,
            color: "#fff", background: "var(--accent)",
            textDecoration: "none", padding: "7px 18px",
            borderRadius: 999, flexShrink: 0,
            transition: "transform 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.transform = "scale(1.05)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.transform = "scale(1)")
          }
        >
          Get started
        </a>
      </nav>
    );
  }

  /* ── MOBILE ───────────────────────────────────────────────── */
  return (
    <>
      {/* Floating pill — compact, auto-width */}
      <nav style={{ ...pillBase, gap: 12, padding: "8px 10px 8px 14px", minWidth: 240 }}>
        {/* Logo */}
        <a href="#hero" onClick={close} style={{ display: "flex", alignItems: "center", flexShrink: 0 }}>
          <Image src="/images/logoevoxy.svg" alt="Evoxy" width={58} height={15} />
        </a>

        {/* Animated section label */}
        <div style={{ overflow: "hidden", height: "1.15em" }}>
          <span
            key={labelKey}
            style={{
              display:       "block",
              fontSize:      11,
              fontWeight:    500,
              letterSpacing: "0.09em",
              textTransform: "uppercase",
              color:         "var(--muted)",
              animation:     "fn-label-in 0.38s cubic-bezier(0.16,1,0.3,1) both",
            }}
          >
            {activeLabel}
          </span>
        </div>

        {/* Divider */}
        <span style={{
          display: "block", width: 1, height: 16,
          background: "rgba(11,47,59,0.12)", flexShrink: 0,
        }} />

        {/* Lucide icon button */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "4px 4px", display: "flex", alignItems: "center",
            justifyContent: "center", flexShrink: 0,
            color: "var(--primary)",
            transition: "opacity 0.2s ease",
          }}
        >
          <div style={{
            position: "relative", width: 18, height: 18,
          }}>
            <span style={{
              position: "absolute", inset: 0, display: "flex",
              alignItems: "center", justifyContent: "center",
              opacity: menuOpen ? 0 : 1,
              transform: menuOpen ? "rotate(90deg) scale(0.7)" : "rotate(0deg) scale(1)",
              transition: "opacity 0.25s ease, transform 0.3s cubic-bezier(0.34,1.4,0.64,1)",
            }}>
              <Menu size={18} strokeWidth={1.75} />
            </span>
            <span style={{
              position: "absolute", inset: 0, display: "flex",
              alignItems: "center", justifyContent: "center",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.7)",
              transition: "opacity 0.25s ease, transform 0.3s cubic-bezier(0.34,1.4,0.64,1)",
            }}>
              <X size={18} strokeWidth={1.75} />
            </span>
          </div>
        </button>
      </nav>

      {/* Full-screen overlay */}
      <div
        style={{
          position:             "fixed",
          inset:                0,
          zIndex:               999,
          background:           "rgba(247,249,250,0.97)",
          backdropFilter:       "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          display:              "flex",
          flexDirection:        "column",
          alignItems:           "center",
          justifyContent:       "center",
          gap:                  6,
          opacity:              menuOpen ? 1 : 0,
          pointerEvents:        menuOpen ? "auto" : "none",
          transition:           "opacity 0.3s ease",
        }}
      >
        {LINKS.map(({ label, href }, i) => {
          const isActive = active === href;
          return (
            <a
              key={href}
              href={href}
              onClick={close}
              style={{
                fontSize:       14,
                fontWeight:     isActive ? 600 : 400,
                color:          isActive ? "var(--primary)" : "var(--muted)",
                textDecoration: "none",
                padding:        "9px 24px",
                borderRadius:   999,
                background:     isActive ? "rgba(11,47,59,0.06)" : "transparent",
                opacity:        menuOpen ? 1 : 0,
                transform:      menuOpen ? "translateY(0px)" : "translateY(10px)",
                transition: [
                  `opacity 0.4s ease ${i * 0.06 + 0.06}s`,
                  `transform 0.45s cubic-bezier(0.16,1,0.3,1) ${i * 0.06 + 0.06}s`,
                  "color 0.2s ease",
                  "background 0.2s ease",
                ].join(", "),
              }}
            >
              {label}
            </a>
          );
        })}

        <div style={{
          width: 32, height: 1,
          background: "rgba(11,47,59,0.1)",
          margin: "8px 0",
          opacity: menuOpen ? 1 : 0,
          transition: `opacity 0.3s ease ${LINKS.length * 0.06 + 0.06}s`,
        }} />

        <a
          href="#contact"
          onClick={close}
          style={{
            fontSize: 13, fontWeight: 500,
            color: "#fff", background: "var(--accent)",
            textDecoration: "none", padding: "10px 28px",
            borderRadius: 999,
            opacity:   menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0px)" : "translateY(10px)",
            transition: [
              `opacity 0.4s ease ${LINKS.length * 0.06 + 0.1}s`,
              `transform 0.45s cubic-bezier(0.16,1,0.3,1) ${LINKS.length * 0.06 + 0.1}s`,
            ].join(", "),
          }}
        >
          Get started
        </a>
      </div>

      <style>{`
        @keyframes fn-label-in {
          from { opacity: 0; transform: translateY(100%); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
    </>
  );
}
