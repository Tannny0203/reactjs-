import React from "react";
import "./About.css";
import {Link} from 'react-router-dom'

export default function About() {
  return (
    <div className="page-container"><div className="about-page">
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>About Us</h1>
          <p>We build strong foundations for a stronger tomorrow.</p>
          <Link to='/'><button className="hero-btn">Explore More</button></Link>
        </div>
      </section>



      <section className="mission-section">
        <h2>Our Mission</h2>
        <p>
          To deliver high-quality construction services with integrity, reliability,
          and a commitment to excellence.
        </p>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <h2>Why Choose Us</h2>

        <div className="choose-list">

          <div className="choose-item">
            <h3>Experienced Team</h3>
            <p>Our skilled professionals bring years of expertise in modern construction.</p>
          </div>

          <div className="choose-item">
            <h3>Quality Materials</h3>
            <p>We use only top-grade materials to ensure strength and durability.</p>
          </div>

          <div className="choose-item">
            <h3>Timely Delivery</h3>
            <p>We complete every project on schedule with precision and care.</p>
          </div>

        </div>
      </section>

    </div></div>
  );
}