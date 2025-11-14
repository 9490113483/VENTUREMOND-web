import React, { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
  const [division, setDivision] = useState("Studio");
  const [service, setService] = useState("");

  const studioServices = [
    "MVP Development",
    "Product Strategy",
    "UI/UX Design",
    "Full Product Build",
    "Funding & GTM Support",
  ];

  const saasServices = [
    "Workspace",
    "Automate",
    "CRM",
    "Desk AI",
    "Custom SaaS Development",
  ];

  const handleDivisionChange = (e) => {
    setDivision(e.target.value);
    setService("");
  };

  return (
    <section className="contact-form-section" id="contact-form">
      <div className="contact-form-container">
        <h2>Tell us about your project</h2>
        <p className="subtitle">
          Share your idea, requirements, or challenge — our team will respond within 24 hours.
        </p>

        <form className="contact-form">
          
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>

          <div className="form-group">
            <label>Company / Startup</label>
            <input type="text" placeholder="Company Name" />
          </div>

          <div className="form-group">
            <label>Division</label>
            <select value={division} onChange={handleDivisionChange}>
              <option>Studio</option>
              <option>SaaS</option>
            </select>
          </div>

          <div className="form-group">
            <label>Service / Product</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              <option value="">Select...</option>
              {(division === "Studio" ? studioServices : saasServices).map(
                (item, idx) => (
                  <option key={idx}>{item}</option>
                )
              )}
            </select>
          </div>

          <div className="form-group wide">
            <label>Message / Project Details</label>
            <textarea placeholder="Tell us about your project, goals, and expectations..." />
          </div>

          <div className="form-group">
            <label>Budget Range (optional)</label>
            <select>
              <option>Select...</option>
              <option>Below $5,000</option>
              <option>$5,000 – $10,000</option>
              <option>$10,000 – $25,000</option>
              <option>$25,000 – $50,000</option>
              <option>$50,000+</option>
            </select>
          </div>

          <div className="form-group">
            <label>Timeline (optional)</label>
            <select>
              <option>Select...</option>
              <option>1–2 Months</option>
              <option>3–4 Months</option>
              <option>5–6 Months</option>
              <option>6+ Months</option>
            </select>
          </div>

          <button type="submit" className="contact-submit-btn">
            Submit Inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
