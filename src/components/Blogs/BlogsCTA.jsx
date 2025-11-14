import React from "react";
import "./BlogsCTA.css";

function BlogsCTA() {
  return (
    <section className="blogs-cta">
      <div className="blogs-cta-container">
        <h2 className="blogs-cta-title">Build With Venturemond</h2>
        <p className="blogs-cta-subtitle">
          Whether you're launching a startup, scaling a SaaS product, or building
          a digital venture — we help transform ideas into scalable products.
        </p>

        <div className="blogs-cta-buttons">
          <a href="/contact" className="cta-btn primary-btn">
            Start a Project
          </a>
          <a href="/contact" className="cta-btn secondary-btn">
            Partner With Venturemond
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogsCTA;
