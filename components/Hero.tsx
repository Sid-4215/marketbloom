export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="fade-in">
          <div className="eyebrow">Creative Studio for Modern Brands</div>
          <div className="hero-title">
            We make your brand
            <span className="gradient"> look premium </span>
            on social.
          </div>
          <p className="hero-sub">
            MarketBloom Studio helps cafés, salons, boutiques, gyms and local businesses
            look like top-tier brands with scroll-stopping posts, reels, branding and websites.
          </p>

          <div className="hero-actions">
            <a href="https://wa.me/919876543210" target="_blank" className="btn btn-gold">
              <i className="fab fa-whatsapp"></i>
              Get a 100% Free Audit
            </a>
            <a href="#portfolio" className="btn btn-outline">
              <i className="fas fa-play"></i>
              See Sample Work
            </a>
          </div>

          <div className="hero-micro">
            <span className="dot"></span>
            <span>Replies in under 15 minutes · Trial month starting at ₹1,999</span>
          </div>

          <div className="hero-badge-row">
            <div className="hero-badge">Designed for small businesses</div>
            <div className="hero-badge">No contracts · Cancel anytime</div>
            <div className="hero-badge">Content, branding & web in one place</div>
          </div>
        </div>

        <div className="hero-card fade-in">
          <div className="hero-card-header">
            <div>
              <div className="hero-card-title">Visual Content Dashboard</div>
              <div className="hero-card-label">Preview of how we think about your brand</div>
            </div>
            <span className="status-pill">
              <span className="dot"></span>
              Active brands
            </span>
          </div>

          <div className="service-tags">
            <span className="service-tag">Instagram Posts</span>
            <span className="service-tag">Reels</span>
            <span className="service-tag">Branding</span>
            <span className="service-tag">Landing Page</span>
          </div>

          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Profile visits</div>
              <div className="metric-value">+143%</div>
              <div className="metric-pill">Last 30 days</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Reel views</div>
              <div className="metric-value">82.4k</div>
              <div className="metric-pill">Best performing</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Brand feel</div>
              <div className="metric-value">Premium</div>
              <div className="metric-pill">Consistent visuals</div>
            </div>
          </div>

          <div className="hero-card-footer">
            <div className="hero-card-note">
              Designed to make your small business look like a high-end brand – without the agency-sized budget.
            </div>
            <a href="#services" className="btn btn-outline" style={{fontSize: '0.78rem', paddingInline: '1rem'}}>
              View our process
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}