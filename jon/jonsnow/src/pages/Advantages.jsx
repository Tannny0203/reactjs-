import React from "react";
import "./Advantages.css";

export default function Advantages() {
  return (
    <div className="page-container"><div className="advantages-section">
      <h2 className="advantages-title">Why Choose Us</h2>
      <p className="advantages-subtitle">
        We focus on quality, trust, and long-term value.
      </p>

      <div className="advantages-cards">
        <div className="adv-card">
          <h3>Experienced Team</h3>
          <p>Our engineers and workers bring years of expertise to every project.</p>
        </div>

        <div className="adv-card">
          <h3>Premium Materials</h3>
          <p>We use only high-grade and durable materials for strength and stability.</p>
        </div>

        <div className="adv-card">
          <h3>On-Time Delivery</h3>
          <p>We follow precise planning to ensure every project is completed on schedule.</p>
        </div>

        <div className="adv-card">
          <h3>Transparent Costs</h3>
          <p>No hidden charges — we maintain complete clarity with our clients.</p>
        </div>

        <div className="adv-card">
          <h3>Strong Safety Culture</h3>
          <p>We ensure strict safety measures to protect our workers and your property.</p>
        </div>

        <div className="adv-card">
          <h3>Customer Support</h3>
          <p>We provide continuous support even after project completion.</p>
        </div>
      </div>
    </div>
    </div>
  );
}
