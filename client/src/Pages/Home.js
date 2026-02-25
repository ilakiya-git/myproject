import React from "react";
import "../App.css";
import "font-awesome/css/font-awesome.min.css";
import Services from "../Components/Home/Services";
import Intro from "../Components/Home/Intro";
import Masthead from "../Components/Home/Masthead";
import AnimatedBackground from "../Components/AnimatedBackground";

function Home() {
  return (
    <div>
      <AnimatedBackground />
      <Masthead />
      <Intro />
      <Services />
      <section className="py-5">
        <div className="container text-center">
          <h3 style={{ color: 'var(--text-primary)' }}>Ready to Get Started?</h3>
          <p className="lead" style={{ color: 'var(--text-secondary)' }}>Join thousands of users learning and using American Sign Language with our comprehensive toolkit.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
