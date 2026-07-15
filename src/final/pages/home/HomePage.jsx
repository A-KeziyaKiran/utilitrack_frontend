import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import "./HomePage.css";

const moduleCards = [
  { index: "01", icon: "🔐", title: "Identity & Access Management",       details: "Secure user onboarding with role‑based access control, session management, and audit logging to meet enterprise security and compliance requirements." },
  { index: "02", icon: "🗺️", title: "Asset Registry & Network Topology",  details: "Centralized asset registry with location data and network topology modeling (parent‑child, upstream/downstream) to support impact analysis and outage tracing." },
  { index: "03", icon: "🔧", title: "Maintenance Planning & Work Orders", details: "Preventive and corrective maintenance planning with work order scheduling, crew assignments, execution tracking, and completion reporting." },
  { index: "04", icon: "⚡", title: "Outage & Incident Management",       details: "End‑to‑end outage lifecycle management including incident logging, crew dispatch, restoration tracking, and root‑cause analysis." },
  { index: "05", icon: "📊", title: "Meter Data & Usage Management",      details: "Manual and automated meter read capture with validation, anomaly detection, missing‑read estimation, and customer usage aggregation." },
  { index: "06", icon: "💳", title: "Billing Reference & Tariff Mapping", details: "Tariff definition and usage‑to‑billing reference mapping to generate accurate, adjustment‑ready billing summaries." },
  { index: "07", icon: "📋", title: "Reliability, Safety & Compliance",   details: "Reliability analytics (SAIDI, SAIFI, CAIDI), safety incident tracking, and generation of draft‑to‑submitted regulatory compliance reports." },
  { index: "08", icon: "🔔", title: "Notifications & Alerts",             details: "Real‑time in‑app notifications for critical outages, maintenance due dates, abnormal consumption, and safety incidents." },
];

const actors = [
  { icon: "📅", role: "Operations Planner",     desc: "Manages maintenance plans, creates work orders, and allocates crews based on priority and availability." },
  { icon: "🦺", role: "Field Technician",       desc: "Executes assigned work orders, captures inspections, logs work details, and updates asset status in the field." },
  { icon: "🖥️", role: "Control Room Operator",  desc: "Monitors network state, manages outages, dispatches crews, and tracks restoration progress in real time." },
  { icon: "💰", role: "Billing & Customer Ops", desc: "Validates meter readings, manages tariff mapping, and reviews billing references and usage exceptions." },
  { icon: "📜", role: "Regulatory Analyst",     desc: "Monitors reliability indices and generates safety and compliance reports for regulatory submission." },
  { icon: "⚙️", role: "Utilities Admin",        desc: "Configures system settings, manages users and roles, and maintains audit and security policies." },
];

const architecture = [
  { label: "Frontend",  value: "React dashboards with role-based module access" },
  { label: "Backend",   value: "REST APIs (Spring Boot), JWT-secured endpoints" },
  { label: "Database",  value: "Relational model — MySQL" },
];

const nonFunctional = [
  { label: "Availability",  value: "99.9% uptime target with graceful degradation" },
  { label: "Security",      value: "RBAC, audit logs, encrypted transport and storage" },
  { label: "Scalability",   value: "Horizontal scaling for large asset graphs and multi-region ops" },
  { label: "Performance",   value: "Optimised for high-concurrency outage and metering peaks" },
  { label: "Observability", value: "Centralised metrics and logs across all modules" },
];

const STATS = [
  { display: "8",      raw: 8,    animated: true,  label: "Integrated Utility Modules",    icon: "🧩" },
  { display: "6",      raw: 6,    animated: true,  label: "Role‑Based User Types",      icon: "👥" },
  { display: "99.9%",  raw: null, animated: false, label: "Availability",    icon: "🛡️" },
  { display: "REST",   raw: null, animated: false, label: "API Architecture", icon: "🔗" },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HomePage() {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState(null);
  const [statVals,     setStatVals]     = useState(["0", "0", "99.9%", "REST"]);
  const counted = useRef(false);

  /* ── Scroll reveal ──────────────────────────────────────────── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-revealed"); obs.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -48px 0px", threshold: 0.06 }
    );
    document.querySelectorAll(".will-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  /* ── Animated stat counters ─────────────────────────────────── */
  useEffect(() => {
    const bar = document.querySelector(".hp-stats-bar");
    if (!bar) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || counted.current) return;
      counted.current = true;
      STATS.forEach((s, i) => {
        if (!s.animated) return;
        let start = null;
        const duration = 1000;
        const tick = (ts) => {
          if (!start) start = ts;
          const p = Math.min((ts - start) / duration, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setStatVals((prev) => {
            const next = [...prev];
            next[i] = p < 1 ? String(Math.round(ease * s.raw)) : s.display;
            return next;
          });
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });
    obs.observe(bar);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="hp-root">
      <Navbar onLogin={() => navigate("/login")} />

      {/* ══ HERO ══════════════════════════════════════════════════ */}
      <section id="home" className="hp-hero">
        <div className="hp-hero-glow"    aria-hidden />
        <div className="hp-hero-grid"    aria-hidden />
        <div className="hp-hero-inner">
          <div className="hp-hero-brand-pill">
            <span className="hp-hero-brand-dot" aria-hidden />
            <span className="hp-hero-brand-name">UtiliTrack</span>
            <span className="hp-hero-brand-sep"  aria-hidden>·</span>
            <span className="hp-hero-brand-tag">Powering End‑to‑End Utility Operations at Enterprise Scale</span>
          </div>
          <h1 className="hp-hero-title">
            UtiliTrack – Utility Asset, Work
            <br className="hp-br" />
            &amp; Outage Management System
          </h1>
          <p className="hp-hero-desc">
            A centralized platform for electric, gas, and water utilities to manage network assets, maintenance workflows, outage operations, metering data, billing references, and regulatory compliance through a secure, role‑based system.
          </p>
          <div className="hp-hero-actions">
            <button className="hp-btn-primary" onClick={() => navigate("/login")}>
              Sign In to Platform
            </button>
            <a className="hp-btn-ghost" href="#services"
               onClick={(e) => { e.preventDefault(); scrollTo("services"); }}>
              Explore Modules
            </a>
          </div>
        </div>

        <div className="hp-stats-bar">
          {STATS.map((s, i) => (
            <div className="hp-stat" key={s.label}>
              <span className="hp-stat-icon" aria-hidden>{s.icon}</span>
              <span className="hp-stat-value">{statVals[i]}</span>
              <span className="hp-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ MODULES ═══════════════════════════════════════════════ */}
      <section id="services" className="hp-section">
        <div className="hp-section-header will-reveal">
          <span className="hp-section-badge">Platform Modules</span>
          <h2 className="hp-section-title">Everything Required to Run Modern Utility Operations</h2>
          <p className="hp-section-sub">
            Eight tightly integrated modules covering the complete utility lifecycle — from asset onboarding and preventive maintenance to outage restoration, meter‑to‑billing flow, and regulatory reporting.
          </p>
        </div>
        <div className="hp-modules-grid">
          {moduleCards.map((m, i) => (
            <div
              key={m.index}
              className={`hp-module-card will-reveal${activeModule === m.index ? " hp-module-card--active" : ""}`}
              style={{ animationDelay: `${i * 60}ms` }}
              onMouseEnter={() => setActiveModule(m.index)}
              onMouseLeave={() => setActiveModule(null)}
            >
              <div className="hp-module-card-top">
                <span className="hp-module-icon" aria-hidden>{m.icon}</span>
                <span className="hp-module-index">{m.index}</span>
              </div>
              <h3 className="hp-module-title">{m.title}</h3>
              <p className="hp-module-desc">{m.details}</p>
              <span className="hp-module-arrow" aria-hidden>→</span>
            </div>
          ))}
        </div>
      </section>

      {/* ══ ROLES ═════════════════════════════════════════════════ */}
      <section className="hp-roles-section">
        <div className="hp-roles-inner">
          <div className="hp-section-header will-reveal">
            <span className="hp-section-badge hp-section-badge--on-dark">Team Roles</span>
            <h2 className="hp-section-title hp-section-title--light">Designed for Every Utility Role</h2>
            <p className="hp-section-sub hp-section-sub--light">
              Role‑specific dashboards and workflows tailored for planners, field technicians, control rooms, billing teams, analysts, and system administrators.
            </p>
          </div>
          <div className="hp-roles-grid">
            {actors.map((a, i) => (
              <div
                key={a.role}
                className="hp-role-card will-reveal"
                style={{ animationDelay: `${i * 65}ms` }}
              >
                <div className="hp-role-icon-wrap" aria-hidden>{a.icon}</div>
                <div>
                  <h4 className="hp-role-name">{a.role}</h4>
                  <p className="hp-role-desc">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ ARCHITECTURE & NFR ════════════════════════════════════ */}
      <div className="hp-band hp-band--surface">
        <section id="insights" className="hp-section">
          <div className="hp-section-header will-reveal">
            <span className="hp-section-badge">Technical Foundation</span>
            <h2 className="hp-section-title">Architecture &amp; Reliability</h2>
            <p className="hp-section-sub">
              Enterprise‑grade, scalable architecture aligned with real‑world utility operations and regulatory requirements.
            </p>
          </div>
          <div className="hp-arch-grid">
            <div className="hp-arch-block will-reveal">
              <div className="hp-arch-block-header">
                <span className="hp-arch-block-icon" aria-hidden>🏗️</span>
                <h3 className="hp-arch-block-title">Technical Architecture</h3>
              </div>
              <ul className="hp-arch-list">
                {architecture.map((a) => (
                  <li key={a.label} className="hp-arch-item">
                    <span className="hp-arch-label">{a.label}</span>
                    <span className="hp-arch-value">{a.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="hp-arch-block will-reveal" style={{ animationDelay: "110ms" }}>
              <div className="hp-arch-block-header">
                <span className="hp-arch-block-icon" aria-hidden>✅</span>
                <h3 className="hp-arch-block-title">Non-Functional Requirements</h3>
              </div>
              <ul className="hp-arch-list">
                {nonFunctional.map((n) => (
                  <li key={n.label} className="hp-arch-item">
                    <span className="hp-arch-label">{n.label}</span>
                    <span className="hp-arch-value">{n.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      {/* ══ CTA ═══════════════════════════════════════════════════ */}
      <section id="contact" className="hp-cta">
        <div className="hp-cta-glow" aria-hidden />
        <div className="hp-cta-inner will-reveal">
          <span className="hp-cta-badge">Ready to Deploy?</span>
          <h2 className="hp-cta-title">Complete Utility Operations.<br />One Unified Platform.</h2>
          <p className="hp-cta-desc">
            From asset and network management to maintenance, outages, metering, billing references, and regulatory analytics — all in one integrated system.
          </p>
          <div className="hp-hero-actions">
            <button className="hp-btn-primary" onClick={() => navigate("/login")}>
              Access Platform
            </button>
            <a className="hp-btn-ghost hp-btn-ghost--light" href="#services"
               onClick={(e) => { e.preventDefault(); scrollTo("services"); }}>
              Explore Modules
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
