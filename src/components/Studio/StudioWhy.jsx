import React from "react";
import "./StudioWhy.css";

export default function StudioWhy() {
  const items = [
    ["Co-building Partnership", "We don’t outsource — we build with you."],
    ["Technical Depth", "Architectures designed for long-term scale."],
    ["Go-To-Market Expertise", "We help you reach real users faster."],
    ["Fast Iteration", "Idea → Prototype → MVP in weeks, not months."],
    ["Founder-first Approach", "We work with founders like extended team members."]
  ];

  return (
    <section className="studio-why">
      <div className="why-container">
        <h2>Why Founders Choose Venturemond</h2>

        <table className="why-table">
          <tbody>
            {items.map((row, i) => (
              <tr key={i}>
                <td className="why-title">{row[0]}</td>
                <td className="why-desc">{row[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
