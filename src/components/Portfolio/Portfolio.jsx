import React from "react";
import "./Portfolio.css";

function Portfolio() {
const projects = [
  {
    id: 1,
    title: "Brand Identity Design",
    category: "Creative Design",
    image: "https://images.unsplash.com/photo-1526948128573-703ee1aeb6fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "SaaS Dashboard UI",
    category: "Product Design",
    image: "https://images.unsplash.com/photo-1591696205602-2f950c417cb9?auto=format&fit=crop&w=900&q=80", // FIXED
  },
  {
    id: 3,
    title: "Digital Marketing Campaign",
    category: "Marketing Strategy",
    image: "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&w=900&q=80", // FIXED
  },
  {
    id: 4,
    title: "E-commerce Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Mobile App UI",
    category: "App Development",
    image: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Corporate Website",
    category: "Frontend Development",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
  },
];


  return (
    <section className="portfolio">
      <div className="portfolio-container">
        <h2 className="portfolio-title">Our Portfolio</h2>
        <p className="portfolio-subtitle">
          A glimpse of our creative work and digital transformations.
        </p>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
