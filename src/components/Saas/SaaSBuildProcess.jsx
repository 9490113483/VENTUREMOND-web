import React from "react";
import "./SaaSBuildProcess.css";

function SaaSBuildProcess() {
  const steps = [
    "Discovery & Planning",
    "Design & Wireframes",
    "Development",
    "Testing & Launch",
  ];

  return (
    <section className="saas-build">
      <h2>How We Build SaaS Products</h2>

      <div className="build-grid">
        {steps.map((step, i) => (
          <div className="build-step" key={i}>
            <div className="build-number">{i + 1}</div>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SaaSBuildProcess;
