import React from "react";
import StudioHero from "../components/Studio/StudioHero";
import StudioAbout from "../components/Studio/StudioAbout";
import StudioTeam from "../components/Studio/StudioTeam";
import StudioPillars from "../components/Studio/StudioPillars";
import StudioProcess from "../components/Studio/StudioProcess";
import StudioWhy from "../components/Studio/StudioWhy";

function StudioPage() {
  return (
    <div>
      <StudioHero />
      <StudioAbout />
      <StudioTeam />
      <StudioPillars/>
      <StudioProcess/>
      <StudioWhy/>
    </div>
  );
}

export default StudioPage;
