'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Header() {
  const [isNavOpen, setIsNavOpen] = useState(false)

  return (
    <header>
      <div className="container header-inner">
        <div className="logo-wrap">
          <div className="logo-badge">MB</div>
          <div>
            <div className="logo-text-main">MarketBloom Studio</div>
            <div className="logo-sub">Premium Creative Studio</div>
          </div>
        </div>

        <button 
          className="mobile-toggle" 
          aria-label="Toggle navigation"
          onClick={() => setIsNavOpen(!isNavOpen)}
        >
          <i className={`fas fa-${isNavOpen ? 'times' : 'bars'}`}></i>
        </button>

        <nav className={isNavOpen ? 'open' : ''}>
          <Link href="/" onClick={() => setIsNavOpen(false)}>Home</Link>
          <Link href="/#services" onClick={() => setIsNavOpen(false)}>Services</Link>
          <Link href="/#portfolio" onClick={() => setIsNavOpen(false)}>Work</Link>
          <Link href="/#pricing" onClick={() => setIsNavOpen(false)}>Pricing</Link>
          <Link href="/#contact" onClick={() => setIsNavOpen(false)}>Contact</Link>
        </nav>

        <div className="header-cta">
          <Link href="/#pricing" className="btn btn-outline">View Plans</Link>
          <a href="https://wa.me/919876543210" target="_blank" className="btn btn-whatsapp">
            <i className="fab fa-whatsapp"></i>
            WhatsApp
          </a>
        </div>
      </div>
    </header>
  )
}