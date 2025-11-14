import React from "react";
import "./Hero.css";
import vmLogo from "../../assets/Logos/VMLogoSquare.png";
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Empowering Innovation with <span>Venturemond</span>
        </h1>
        <p className="hero-description">
          We build scalable digital products and SaaS solutions to help your business
          grow faster and smarter.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-outline">Learn More</button>
        </div>
      </div>

      <div className="hero-image">
       <img src={vmLogo} alt="Venturemond Logo" className="nav-logo" />
      </div>
    </section>
  );
}

export default Hero;
