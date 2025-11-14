import React from "react";
import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import About from "../components/About/About";
import WhyChoose from "../components/WhyChoose/WhyChoose";
import Portfolio from "../components/Portfolio/Portfolio";

function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <About />
      <WhyChoose />
      <Portfolio />
    </div>
  );
}

export default Home;
