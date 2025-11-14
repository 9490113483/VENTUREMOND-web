import React from "react";
import "./StudioPillars.css";

export default function StudioPillars() {
  const pillars = [
    {
      title: "Research & Validation",
      desc: "Customer discovery, problem validation, competitive analysis, and real-world insights."
    },
    {
      title: "MVP & Product Development",
      desc: "Rapid prototyping, UX-first development, scalable engineering foundations."
    },
    {
      title: "Product Roadmaps & Tech Strategy",
      desc: "Architecture planning, release cycles, and long-term technology strategy."
    },
    {
      title: "Growth & Go-To-Market",
      desc: "Positioning, user funnel design, onboarding flows, and traction building."
    }
  ];

  return (
    <section className="studio-pillars">
      <div className="pillars-container">
        <h2 className="pillars-title">The Four Pillars</h2>

        <div className="pillars-grid">
          {pillars.map((item, i) => (
            <div className="pillar-card" key={i}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
