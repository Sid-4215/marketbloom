export default function Portfolio() {
  return (
    <section id="portfolio">
      <div className="container">
        <div className="section-heading fade-in">
          <div className="section-eyebrow">Sample work</div>
          <h2 className="section-title">A taste of <span>what we create</span>.</h2>
          <p className="section-subtitle">
            These are representative project types. Your actual designs will be crafted specifically for your brand, industry and audience.
          </p>
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-mug-hot"></i> Café · Instagram Grid</div>
            <div className="portfolio-title">Warm, minimal coffee shop feed</div>
            <div className="portfolio-metric">Saved & shared 3× more than their older posts.</div>
          </div>

          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-cut"></i> Salon · Reels Pack</div>
            <div className="portfolio-title">Before/after & transformation reels</div>
            <div className="portfolio-metric">Brought daily enquiries directly from Instagram.</div>
          </div>

          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-dumbbell"></i> Gym · Brand Identity</div>
            <div className="portfolio-title">Bold, high-contrast fitness visuals</div>
            <div className="portfolio-metric">Aligned posters, reels & profile into one style.</div>
          </div>

          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-tshirt"></i> Boutique · Visual Kit</div>
            <div className="portfolio-title">Soft, elegant fashion content kit</div>
            <div className="portfolio-metric">Improved perceived brand value instantly.</div>
          </div>

          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-utensils"></i> Tiffin · Website + Social</div>
            <div className="portfolio-title">Simple landing page + weekly menu posts</div>
            <div className="portfolio-metric">Made ordering and trust-building easy.</div>
          </div>

          <div className="portfolio-card fade-in">
            <div className="portfolio-badge"><i className="fas fa-leaf"></i> Wellness · Branding</div>
            <div className="portfolio-title">Calm, premium wellness brand identity</div>
            <div className="portfolio-metric">Unified their offline & online presence.</div>
          </div>
        </div>

        <div style={{textAlign: 'center'}}>
          <a href="https://wa.me/919876543210" target="_blank" className="btn btn-outline">
            Show me examples for my business
          </a>
        </div>
      </div>
    </section>
  )
}