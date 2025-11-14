import React from "react";
import "./StudioTeam.css";

function StudioTeam() {
  const team = [
    {
      id: 1,
      name: "Girja Shankar Dubey",
      role: "Chief Executive Officer",
      img: "https://www.webhizzy.in/assets/images/team/ceo_webhizzy_girja_shankar_dubey-sq.jpg",
    },
    {
      id: 2,
      name: "Aditya Dubey",
      role: "Founder - Head of Full Stack Engineering",
      img: "https://www.webhizzy.in/assets/images/team/ea_webhizzy_aditya_dubey.webp",
    },
    {
      id: 3,
      name: "Kavyanth Munagala",
      role: "Co-Founder & CEO of Venturemond",
      img: "https://www.webhizzy.in/assets/images/team/kavyanth_munagala.webp",
    },
    {
      id: 4,
      name: "Naveen",
      role: "Frontend devloper",
      img: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=60",
    },
  ];

  return (
    <section className="studio-team">
      <h2 className="studio-team-title">Meet Our Creative Team</h2>
      <div className="studio-team-grid">
        {team.map((member) => (
          <div key={member.id} className="studio-team-card">
            <img src={member.img} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StudioTeam;
