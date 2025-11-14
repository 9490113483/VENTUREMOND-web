import React from "react";
import "./BlogsCaseStories.css";

function BlogsCaseStories() {
  return (
    <section className="case-stories">
      <div className="case-stories-container">
        <h2 className="case-title">Case Stories</h2>
        <p className="case-subtitle">
          A look at products, MVPs, and systems crafted inside Venturemond Studio and SaaS.
        </p>

        <div className="case-grid">
          {/* Card 1 */}
          <div className="case-card">
            <h3>Workspace – Private Productivity OS</h3>
            <p>
              How we engineered a privacy-first productivity system for founders and fast teams.
            </p>
            <span>View Story →</span>
          </div>

          {/* Card 2 */}
          <div className="case-card">
            <h3>SkaleBot – Automation for Modern Teams</h3>
            <p>
              From idea validation to scalable automation tools — built inside Venturemond Studio.
            </p>
            <span>View Story →</span>
          </div>

          {/* Card 3 */}
          <div className="case-card">
            <h3>Retail Intelligence MVP</h3>
            <p>
              A data-driven MVP helping local businesses understand customer behavior with AI.
            </p>
            <span>View Story →</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogsCaseStories;
