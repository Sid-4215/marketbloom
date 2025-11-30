'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'

// Tell TypeScript that window.gtag exists
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

export default function ThankYou() {
  useEffect(() => {
    // Run only in browser & only if gtag is loaded
    if (typeof window !== 'undefined' && typeof window.gtag !== 'undefined') {
      window.gtag('event', 'conversion', {
        send_to: 'G-MJMX5TSJ75/conversion',
        value: 1.0,
        currency: 'INR'
      })

      window.gtag('event', 'form_submission', {
        event_category: 'Contact',
        event_label: 'Thank You Page'
      })
    }
  }, [])

  return (
    <div className="thank-you-page">
      <Header />
      
      <main>
        <section className="thank-you-section">
          <div className="container">
            <div className="thank-you-icon">
              <i className="fas fa-check"></i>
            </div>
            
            <h1 className="thank-you-title">Thank You for <span>Reaching Out!</span></h1>
            
            <p className="thank-you-subtitle">
              We've received your details and will get back to you within a few hours on WhatsApp with ideas specifically for your brand.
            </p>

            <div className="thank-you-card">
              <h3>What Happens Next?</h3>
              <p>While you wait, here's what to expect:</p>
              
              <div className="next-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Initial Analysis</h4>
                    <p>We review your business details.</p>
                  </div>
                </div>
                
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Custom Ideas</h4>
                    <p>We prepare sample visuals & plan.</p>
                  </div>
                </div>
                
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>WhatsApp Chat</h4>
                    <p>We contact you with ideas & pricing.</p>
                  </div>
                </div>
              </div>

              <p><strong>Response time:</strong> 2–4 hours (10am–8pm)</p>
            </div>

            <div className="action-buttons">
              <Link href="/#portfolio" className="btn btn-outline">
                <i className="fas fa-images"></i>
                Browse Our Portfolio
              </Link>
              <a href="https://wa.me/919876543210" target="_blank" className="btn btn-whatsapp">
                <i className="fab fa-whatsapp"></i>
                Message Us Directly
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
