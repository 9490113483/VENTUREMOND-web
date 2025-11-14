import React from "react";
import "./About.css";
import aboutus from "../../assets/Logos/About us.jpg";

function About() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
         <img src={aboutus} alt="About us "  />
        </div>

        <div className="about-content">
          <h2 className="about-title">About Us</h2>
          <p className="about-description">
            Venturemond is a creative digital agency that helps startups and
            enterprises build impactful products and experiences. We blend
            design, technology, and strategy to transform ideas into scalable
            digital solutions.
          </p>

          <p className="about-description">
            Our team consists of developers, designers, and thinkers who
            collaborate closely with our clients to deliver high-quality results
            — on time, every time.
          </p>

          <div className="about-stats">
            <div className="about-stat">
              <h3>2+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="about-stat">
              <h3>20+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="about-stat">
              <h3>20+</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
