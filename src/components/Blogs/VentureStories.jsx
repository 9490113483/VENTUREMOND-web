import React from "react";
import "./VentureStories.css";

function VentureStories() {
  const stories = [
    {
      title: "How We Helped Scale an AI Workspace to 5,000 Users",
      founder: "Girja Shankar Dubey, Founder – Venturemond",
      summary:
        "From MVP to growth engine — product strategy, UX redesign, and scalable backend setup.",
    },
    {
      title: "Rebuilding a Legacy CRM into a Modern SaaS Platform",
      founder: "Aditya Dubey, Co-Founder – Venturemond",
      summary:
        "Full product transformation — modular architecture, clean UI, and automation-first workflows.",
    },
    {
      title: "The Journey of Turning a Prototype into a Funded Startup",
      founder: "Kavyanth Munagala, Founder – Venturemond",
      summary:
        "Rapid validation, investor-ready pitch, feature roadmap, and early user traction.",
    },
  ];

  return (
    <section className="venture-stories">
      <div className="venture-container">
        <h2 className="venture-title">Venture Stories</h2>
        <p className="venture-subtitle">
          Founder collaborations, product breakthroughs, and the stories behind
          fast-scaling ventures.
        </p>

        <div className="venture-grid">
          {stories.map((story, index) => (
            <div key={index} className="venture-card">
              <h3 className="venture-card-title">{story.title}</h3>
              <p className="venture-card-founder">{story.founder}</p>
              <p className="venture-card-summary">{story.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default VentureStories;
