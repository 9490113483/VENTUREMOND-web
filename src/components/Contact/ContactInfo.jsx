import React from "react";
import "./ContactInfo.css";
import { FaEnvelope, FaLinkedin, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactInfo() {
  return (
    <section className="contact-info-section">
      <div className="contact-info-container">

        <h2 className="contact-info-title">Get in Touch</h2>
        <p className="contact-info-subtitle">
          Whether you're building a new product or scaling an existing one — we’re here to help.
        </p>

        <div className="contact-info-grid">

          {/* Left: Contact Details */}
          <div className="contact-details">
            <div className="contact-detail-item">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>Email</h4>
                <p>hello@venturemond.com</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <FaWhatsapp className="contact-icon" />
              <div>
                <h4>WhatsApp</h4>
                <p>+91 9618271171</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <FaLinkedin className="contact-icon" />
              <div>
                <h4>LinkedIn</h4>
                <p>linkedin.com/company/venturemond</p>
              </div>
            </div>

            <div className="contact-detail-item">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4>Office</h4>
                <p>
                  4th Floor, Bizness Square,  
                  <br /> Hitec City, Hyderabad – 500084
                </p>
              </div>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="contact-map">
            <iframe
              title="Venturemond Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.766789343708!2d78.37482197509609!3d17.44775398345171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93eebb7cd3fb%3A0x4ae66d7d00b5f365!2sBizness%20Square!5e0!3m2!1sen!2sin!4v1706522233000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
