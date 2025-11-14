import React from "react";
import "./WhyChoose.css";
import { FaLightbulb, FaLaptopCode, FaHandshake, FaRocket } from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="whychoose">
      <div className="whychoose-container">
        <h2 className="whychoose-title">Why Choose Us</h2>
        <p className="whychoose-subtitle">
          We deliver innovation and reliability through strategy, design, and technology.
        </p>

        <div className="whychoose-grid">
          <div className="whychoose-card">
            <FaLightbulb className="whychoose-icon" />
            <h3>Creative Solutions</h3>
            <p>
              We craft unique digital solutions that help your brand stand out in a competitive market.
            </p>
          </div>

          <div className="whychoose-card">
            <FaLaptopCode className="whychoose-icon" />
            <h3>Expert Developers</h3>
            <p>
              Our skilled developers ensure clean code, high performance, and seamless user experience.
            </p>
          </div>

          <div className="whychoose-card">
            <FaHandshake className="whychoose-icon" />
            <h3>Trusted Partnership</h3>
            <p>
              We work closely with our clients to ensure long-term growth and trusted collaboration.
            </p>
          </div>

          <div className="whychoose-card">
            <FaRocket className="whychoose-icon" />
            <h3>Fast Delivery</h3>
            <p>
              We combine agile methods and strong teamwork to deliver projects quickly and efficiently.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChoose;
