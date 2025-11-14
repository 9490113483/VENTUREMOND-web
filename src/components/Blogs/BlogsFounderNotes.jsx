import React from "react";
import "./BlogsFounderNotes.css";

function BlogsFounderNotes() {
  return (
    <section className="founder-notes">
      <div className="founder-notes-container">
        <h2 className="notes-title">Founder Notes</h2>
        <p className="notes-subtitle">
          Brief, high-quality thoughts on building, scaling, and product clarity.
        </p>

        <div className="notes-grid">

          {/* Note 1 */}
          <div className="note-card">
            <h3>The MVP Trap</h3>
            <p>
              Most founders overbuild in Month 1 and delay real learning.
              The smartest founders ship fast, measure fast, iterate fast.
            </p>
            <span>Read Note →</span>
          </div>

          {/* Note 2 */}
          <div className="note-card">
            <h3>Design Before Development</h3>
            <p>
              A product with great design clarity reduces engineering time,
              improves alignment, and cuts 30–40% of iteration cycles.
            </p>
            <span>Read Note →</span>
          </div>

          {/* Note 3 */}
          <div className="note-card">
            <h3>Speed is a moat</h3>
            <p>
              Moving fast doesn't mean breaking things — it means operating
              with precision, removing friction, and focusing on impact.
            </p>
            <span>Read Note →</span>
          </div>

        </div>
      </div>
    </section>
  );
}

export default BlogsFounderNotes;
