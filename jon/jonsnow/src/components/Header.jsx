import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header>
      <header>
        <div style={{ display: "flex", alignItems: "center" }}>
          <Link to = '/'><img src="img\logu.jpg" alt="logo" />
          <span className='spanlink'>Your Business</span></Link>
        </div>

        <nav >
          <Link to="/" >Home</Link>
          <Link to="/about">About</Link>
          <Link to="/advantages">Advantages</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>
    </header>
  )
}
