import React from "react";
import "./AboutSaaS.css";

function AboutSaaS() {
  return (
    <section className="about-saas">
      <div className="about-left">
        <h2>About Venturemond SaaS</h2>
        <p>
          Our products are engineered with a privacy-first mindset, built on scalable
          cloud-native infrastructure, and designed with world-class UI/UX principles.
        </p>

        <p>
          Every SaaS product we ship is optimized for speed, security, and long-term
          adaptability — ensuring businesses can grow without limitations.
        </p>
      </div>

      <div className="about-right">
        <div className="about-image"></div>
      </div>
    </section>
  );
}

export default AboutSaaS;
