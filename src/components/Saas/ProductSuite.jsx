import React from "react";
import "./productSuite.css";

function ProductSuite() {
  const products = [
    { name: "Workspace", status: "Live" },
    { name: "Automate", status: "Prototype" },
    { name: "CRM", status: "Research" },
    { name: "Desk AI", status: "Concept" },
  ];

  return (
    <section className="product-suite">
      <h2>Venturemond Product Suite</h2>

      <div className="suite-grid">
        {products.map((p, i) => (
          <div className="suite-card" key={i}>
            <h3>{p.name}</h3>
            <p className={`status ${p.status.toLowerCase()}`}>{p.status}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProductSuite;
