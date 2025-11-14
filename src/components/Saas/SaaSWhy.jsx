import React from "react";
import "./SaaSWhy.css";

function SaaSWhy() {
  const points = [
    "Privacy-first engineering",
    "Cloud-native and scalable",
    "Design-first product philosophy",
    "Faster product delivery",
    "Built for long-term growth",
  ];

  return (
    <section className="saas-why">
      <h2>Why Venturemond SaaS?</h2>

      <ul className="why-list">
        {points.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default SaaSWhy;
