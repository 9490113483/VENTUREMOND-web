import React from "react";
import "./ContactHero.css";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-inner">
        <div className="contact-hero-left">
          <h1>Talk to Venturemond</h1>
          <p className="lead">
            Whether it's Studio, SaaS, or a strategic partnership — tell us about
            your idea and we'll help you evaluate the next steps.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-form" className="btn primary">Start a Project</a>
            <a href="#contact-info" className="btn ghost">Partner With Us</a>
          </div>
        </div>

        <div className="contact-hero-right">
          <div className="contact-hero-card">
            <div className="meta">
              <strong>Office</strong>
              <span>4th Floor, Bizness Square, Hitec City, Hyderabad – 500084</span>
            </div>
            <div className="meta">
              <strong>Email</strong>
              <span>hello@venturemond.com</span>
            </div>
            <div className="meta">
              <strong>WhatsApp</strong>
              <span>+91 98765 43210</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
