import React from "react";
import "./Services.css";

function Services() {
  const services = [
    {
      id: 1,
      title: "Product Strategy",
      description:
        "We help you define your vision, validate your ideas, and create a roadmap for building successful digital products.",
      icon: "💡",
    },
    {
      id: 2,
      title: "UI/UX Design",
      description:
        "Beautiful, user-centered interfaces designed to provide intuitive and engaging digital experiences.",
      icon: "🎨",
    },
    {
      id: 3,
      title: "Web & App Development",
      description:
        "Full-stack development for scalable websites and applications using modern frameworks and best practices.",
      icon: "⚙️",
    },
    {
      id: 4,
      title: "SaaS Solutions",
      description:
        "Custom SaaS platforms built to help you automate workflows, improve collaboration, and drive growth.",
      icon: "🚀",
    },
  ];

  return (
    <section className="services">
      <div className="services-container">
        <h2 className="services-title">Our Services</h2>
        <p className="services-subtitle">
          We combine creativity and technology to deliver solutions that empower
          brands and businesses.
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-name">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
