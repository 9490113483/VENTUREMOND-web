import React from "react";
import "./FeaturedProduct.css";

function FeaturedProduct() {
  return (
    <section className="featured-product">
      <div className="featured-content">
        <h2>Venturemond Workspace</h2>

        <p className="featured-tag">Private. Smart. Seamless.</p>

        <p className="featured-description">
          Workspace is our flagship productivity system — combining private collaboration,
          automated workflows, and intelligent task management.
        </p>

        <button className="saas-primary-btn">View Product</button>
      </div>

      <div className="featured-image"></div>
    </section>
  );
}

export default FeaturedProduct;
