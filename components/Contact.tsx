'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Contact() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    business: '',
    service: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Key': process.env.NEXT_PUBLIC_API_KEY || 'marketbloom_secure_key_2025'
        },
        body: JSON.stringify(formData)
      })

      const result = await response.json()

      if (result.success) {
        router.push('/thank-you')
      } else {
        alert('There was an error submitting the form. Please try again.')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('There was an error submitting the form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-card">
            <h3>Start your brand transformation</h3>
            <p>Tell us about your business and we'll prepare custom ideas for you.</p>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your name *</label>
                <input 
                  type="text" 
                  id="name"
                  name="name"
                  className="form-control" 
                  placeholder="John Doe" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="business">Business name *</label>
                <input 
                  type="text" 
                  id="business"
                  name="business"
                  className="form-control" 
                  placeholder="e.g., Bloom Café" 
                  required
                  value={formData.business}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Service interested in *</label>
                <select 
                  id="service"
                  name="service"
                  className="form-select" 
                  required
                  value={formData.service}
                  onChange={handleChange}
                  disabled={isSubmitting}
                >
                  <option value="">Select a service</option>
                  <option value="social-media">Social Media Posts</option>
                  <option value="reels">Reels & Video</option>
                  <option value="branding">Branding & Identity</option>
                  <option value="website">Website & Landing Page</option>
                  <option value="full-package">Full Package</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="phone">WhatsApp number *</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  className="form-control" 
                  placeholder="98XXXXXX10" 
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Anything specific you'd like? (optional)</label>
                <textarea 
                  id="message"
                  name="message"
                  className="form-control" 
                  placeholder="Current challenges, specific requirements, timeline..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-gold" 
                style={{width: '100%'}}
                disabled={isSubmitting}
              >
                <i className="fab fa-whatsapp"></i>
                {isSubmitting ? 'Sending...' : 'Send & Get Free Audit'}
              </button>
            </form>
          </div>

          <div className="contact-aside">
            <h4>What happens after you fill this?</h4>
            <div className="contact-points">
              <div className="contact-point">
                <i className="fas fa-comment"></i>
                <span>We'll reach out on WhatsApp within 2 hours</span>
              </div>
              <div className="contact-point">
                <i className="fas fa-palette"></i>
                <span>Prepare 2-3 sample visuals for your business</span>
              </div>
              <div className="contact-point">
                <i className="fas fa-calendar"></i>
                <span>Share a simple content plan & pricing</span>
              </div>
            </div>

            <div className="contact-footer-note">
              <p><strong>No spam, no pushy sales.</strong> Just a friendly chat about making your brand look premium.</p>
            </div>

            <div style={{marginTop: '2rem'}}>
              <a href="https://wa.me/919876543210" target="_blank" className="btn btn-outline">
                <i className="fab fa-whatsapp"></i>
                Message directly on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}