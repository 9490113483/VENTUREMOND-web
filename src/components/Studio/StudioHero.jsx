import React from "react";
import "./StudioHero.css";

export default function StudioHero() {
  return (
    <section className="studio-hero">
      <div className="studio-hero-container">
        <h1 className="studio-hero-title">
          From Idea to Product — We Build Ventures That Scale.
        </h1>
        <p className="studio-hero-subtext">
          Your idea deserves more than execution. We co-build, co-strategize, and
          co-own the product journey with you.
        </p>

        <div className="studio-hero-buttons">
          <a className="btn primary" href="#studio-about">Learn More</a>
          <a className="btn outline" href="/contact">Start a Project</a>
        </div>
      </div>
    </section>
  );
}
