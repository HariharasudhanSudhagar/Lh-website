import { useState } from "react";
import "./highlightspanel.css";

export default function HighlightsPanel() {
  const [active, setActive] = useState(0);

  const quotes = [
    "Vinay uses AI not for shortcuts, but for service — transforming technology into a bridge for humanity.",
    "Every project begins with a single rule: Human first, technology second.",
    "A rare founder who blends engineering precision with deep empathy."
  ];

  return (
    <section className="highlights section">
      <div className="container">

        {/* HEADER */}
        <div className="section-header">
          <span className="badge">Featured Initiatives</span>
          <h2 className="section-title">Building Technology with Purpose</h2>
          <p className="section-subtitle">
            Our work is guided by ethics, community collaboration, and long-term impact.
          </p>
        </div>

        {/* INITIATIVES */}
        <div className="initiatives-grid">

          <div className="initiative-card">
            <h4>LightBoard Network</h4>
            <p>
              Dignity-based micro-earning through wearable LED systems designed
              with safety, consent, and transparency.
            </p>
          </div>

          <div className="initiative-card">
            <h4>CoOwner AI</h4>
            <p>
              Collaborative AI platform enabling communities to co-create,
              govern, and share value fairly.
            </p>
          </div>

        </div>

        {/* QUOTE */}
        <div className="quote-box">
          “{quotes[active]}”
          <span className="quote-author">
            — {active === 0 ? "AI collaborator" : active === 1 ? "LH Philosophy" : "Community Insight"}
          </span>
        </div>

        <div className="dots">
          {quotes.map((_, i) => (
            <span
              key={i}
              onClick={() => setActive(i)}
              className={active === i ? "dot active" : "dot"}
            ></span>
          ))}
        </div>

        {/* MISSION */}
        <div className="mission-section">
          <h3>Mission</h3>
          <p>
            To design and deploy human-centered technologies that strengthen
            communities, promote dignity, and create equitable opportunities for all.
          </p>
        </div>

        {/* VALUES + WORK */}
        <div className="info-grid">

          <div>
            <h3>Guiding Values</h3>
            <ul>
              <li><strong>Human First</strong> — people over metrics</li>
              <li><strong>Community Impact</strong> — measure what matters</li>
              <li><strong>Simplicity & Accessibility</strong> — tools anyone can use</li>
              <li><strong>Integrity & Trust</strong> — transparent & safe by design</li>
              <li><strong>Legacy Thinking</strong> — build for generations</li>
            </ul>
          </div>

          <div>
            <h3>How We Work</h3>
            <ul>
              <li>Rapid prototypes with ethical guardrails</li>
              <li>Pilots with community partners and NGOs</li>
              <li>Transparent reporting of social impact</li>
              <li>Iterate, open up, and scale responsibly</li>
            </ul>
          </div>

        </div>

        {/* FOOT NOTE */}
        <p className="base-note">
          Based in Sugar Land, Texas • Operating globally with partners
        </p>

      </div>
    </section>
  );
}