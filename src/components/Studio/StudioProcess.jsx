import React from "react";
import "./StudioProcess.css";

function StudioProcess() {
  return (
    <section className="studio-process">
      <div className="process-container">
        <h2 className="process-title">How We Work — A Structured 5-Step Process</h2>

        <div className="process-slider">

          <div className="process-card">
            <div className="step-num">1</div>
            <p className="process-text">Founder Alignment & Requirement Deep-Dive</p>
          </div>

          <div className="process-card">
            <div className="step-num">2</div>
            <p className="process-text">User Research & Market Validation</p>
          </div>

          <div className="process-card">
            <div className="step-num">3</div>
            <p className="process-text">Product Architecture & Roadmap Planning</p>
          </div>

          <div className="process-card">
            <div className="step-num">4</div>
            <p className="process-text">MVP & Full Product Development</p>
          </div>

          <div className="process-card">
            <div className="step-num">5</div>
            <p className="process-text">Launch, Scale & Continuous Iterations</p>
          </div>

          {/* Duplicate set for infinite sliding */}
          <div className="process-card">
            <div className="step-num">1</div>
            <p className="process-text">Founder Alignment & Requirement Deep-Dive</p>
          </div>

          <div className="process-card">
            <div className="step-num">2</div>
            <p className="process-text">User Research & Market Validation</p>
          </div>

          <div className="process-card">
            <div className="step-num">3</div>
            <p className="process-text">Product Architecture & Roadmap Planning</p>
          </div>

          <div className="process-card">
            <div className="step-num">4</div>
            <p className="process-text">MVP & Full Product Development</p>
          </div>

          <div className="process-card">
            <div className="step-num">5</div>
            <p className="process-text">Launch, Scale & Continuous Iterations</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default StudioProcess;
