import React from "react";
import "./BehindTheBuilds.css";

const BehindTheBuilds = () => {
  return (
    <div className="behind-container">
      <div className="behind-header">
        <h2>Behind The Builds</h2>
        <p>Stories, process, and people who craft every detail with passion.</p>
      </div>

      <div className="behind-grid">
        <div className="behind-card">
          <img
            src="https://images.unsplash.com/photo-1542744095-fcf48d80b0fd"
            alt="Design Process"
          />
          <h3>The Design Process</h3>
          <p>
            Go inside our workflow — from concept sketches to detailed execution.
          </p>
        </div>

        <div className="behind-card">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmuWNSIkYhY6NY3-C14mXt3XQogcBItns_aA&s"
            alt="Team Work"
          />
          <h3>Meet the Team</h3>
          <p>
            Know the experts who bring your spaces to life with dedication.
          </p>
        </div>

        <div className="behind-card">
          <img
            src="https://d2ds8yldqp7gxv.cloudfront.net/Blog+Explanatory+Images/What+is+Project+Execution+1.webp"
            alt="Execution"
          />
          <h3>Execution & Build</h3>
          <p>
            A transparent journey of materials, craftsmanship & onsite precision.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BehindTheBuilds;
