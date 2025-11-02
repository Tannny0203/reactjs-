import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <div className="page-container">
      <div className="contact-container">
        <h2 className="contact-title">Contact Us</h2>
        <p className="contact-subtitle">
          Have questions or want to work with us? Reach out below.
        </p>

        <form className="contact-form">
          <div className="form-group">
            <label>Your Name</label>
            <input type="text" placeholder="Enter your full name" required />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="Enter your email" required />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" placeholder="Enter your phone number" required />
          </div>

          <div className="form-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." required></textarea>
          </div>

          <button className="contact-btn" type="submit">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
