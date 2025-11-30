export default function Pricing() {
  return (
    <section id="pricing">
      <div className="container">
        <div className="section-heading fade-in">
          <div className="section-eyebrow">Pricing</div>
          <h2 className="section-title">Clear plans for <span>real businesses</span>.</h2>
          <p className="section-subtitle">
            Start small with a trial, grow into a monthly retainer when you see how your brand looks and performs with professional visuals.
          </p>
        </div>

        <div className="pricing-grid">
          <div className="pricing-card fade-in">
            <div className="pricing-pill">Starter visuals</div>
            <div className="pricing-name">Launch Kit</div>
            <div className="price-row">
              <div className="price-main">₹2,999</div>
              <div className="price-sub">/ month</div>
            </div>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i><span>8 social media posts</span></li>
              <li><i className="fas fa-check"></i><span>2 reels from your photos/videos</span></li>
              <li><i className="fas fa-check"></i><span>Captions & basic hashtags</span></li>
              <li><i className="fas fa-check"></i><span>Feed layout suggestions</span></li>
            </ul>
            <a href="https://wa.me/919876543210" target="_blank" className="btn btn-outline" style={{width: '100%'}}>
              Start with Launch Kit
            </a>
          </div>

          <div className="pricing-card featured fade-in">
            <div className="pricing-pill">Most popular</div>
            <div className="pricing-name">Growth Brand</div>
            <div className="price-row">
              <div className="price-main">₹4,999</div>
              <div className="price-sub">/ month</div>
            </div>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i><span>12 posts + 4 reels per month</span></li>
              <li><i className="fas fa-check"></i><span>Light brand refinement (colors & fonts)</span></li>
              <li><i className="fas fa-check"></i><span>Monthly content calendar</span></li>
              <li><i className="fas fa-check"></i><span>Basic profile optimisation</span></li>
            </ul>
            <a href="https://wa.me/919876543210" target="_blank" className="btn btn-gold" style={{width: '100%'}}>
              Choose Growth Brand
            </a>
          </div>

          <div className="pricing-card fade-in">
            <div className="pricing-pill">Serious branding</div>
            <div className="pricing-name">Signature Studio</div>
            <div className="price-row">
              <div className="price-main">₹7,999</div>
              <div className="price-sub">/ month</div>
            </div>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i><span>16 posts + 6 reels per month</span></li>
              <li><i className="fas fa-check"></i><span>Brand kit (logo or refinement, colors, fonts)</span></li>
              <li><i className="fas fa-check"></i><span>Menu/poster/one basic packaging design</span></li>
              <li><i className="fas fa-check"></i><span>Priority revisions & support</span></li>
            </ul>
            <a href="https://wa.me/919876543210" target="_blank" className="btn btn-outline" style={{width: '100%'}}>
              Go Signature
            </a>
          </div>
        </div>

        <div className="trial-note fade-in">
          <p>
            <span>Trial Offer:</span> First month at ₹1,999 for select businesses.
            No long-term lock-in, no hidden fees.
          </p>
        </div>
      </div>
    </section>
  )
}