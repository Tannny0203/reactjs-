import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Footer() {
  return (
    <footer className="text-center text-white py-4" style={{ background: "linear-gradient(135deg, #4a2cff, #7b5bff)" }}>
      <div className="container">
        <h5 className="mb-3">Your Business</h5>

        <ul className="list-unstyled d-flex justify-content-center gap-4 mb-3">
          <li><a href="/about" className="text-white text-decoration-none">About</a></li>
          <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
          <li><a href="/services" className="text-white text-decoration-none">Services</a></li>
        </ul>

        <p className="m-0">© 2025 Your Company Name | All Rights Reserved</p>
      </div>
    </footer>
  );
}
