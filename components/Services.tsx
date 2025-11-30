export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-heading fade-in">
          <div className="section-eyebrow">What we do</div>
          <h2 className="section-title">One studio for <span>all your visuals</span>.</h2>
          <p className="section-subtitle">
            From daily posts to full brand identity and websites, we handle the creative side so you can focus on running the business.
          </p>
        </div>

        <div className="services-grid">
          <div className="service-card fade-in">
            <div className="service-icon">
              <i className="fas fa-images"></i>
            </div>
            <h3>Social Media Posts</h3>
            <p className="service-desc">
              Clean, on-brand posts that make your feed look intentional, not random.
            </p>
            <ul className="service-list">
              <li><i className="fas fa-check"></i><span>Static & carousel post design</span></li>
              <li><i className="fas fa-check"></i><span>Content ideas based on your niche</span></li>
              <li><i className="fas fa-check"></i><span>Captions & basic hashtag suggestions</span></li>
              <li><i className="fas fa-check"></i><span>Feed layout that feels premium</span></li>
            </ul>
          </div>

          <div className="service-card fade-in">
            <div className="service-icon">
              <i className="fas fa-film"></i>
            </div>
            <h3>Reels & Short Video</h3>
            <p className="service-desc">
              Simple, effective reels made from your photos, clips or stock footage.
            </p>
            <ul className="service-list">
              <li><i className="fas fa-check"></i><span>Reels using your raw photos/videos</span></li>
              <li><i className="fas fa-check"></i><span>Text-only & stock-based reels</span></li>
              <li><i className="fas fa-check"></i><span>Trendy formats with templates</span></li>
              <li><i className="fas fa-check"></i><span>Optimised for reach & saves</span></li>
            </ul>
          </div>

          <div className="service-card fade-in">
            <div className="service-icon">
              <i className="fas fa-pen-nib"></i>
            </div>
            <h3>Branding & Identity</h3>
            <p className="service-desc">
              Give your business a recognisable, consistent visual style everywhere.
            </p>
            <ul className="service-list">
              <li><i className="fas fa-check"></i><span>Logo & brandmark options</span></li>
              <li><i className="fas fa-check"></i><span>Colors, fonts & brand style guide</span></li>
              <li><i className="fas fa-check"></i><span>Social media kit templates</span></li>
              <li><i className="fas fa-check"></i><span>Menu, flyer or basic packaging design</span></li>
            </ul>
          </div>

          <div className="service-card fade-in">
            <div className="service-icon">
              <i className="fas fa-globe"></i>
            </div>
            <h3>Landing Pages & Websites</h3>
            <p className="service-desc">
              Simple, modern websites that match your brand and convert visitors.
            </p>
            <ul className="service-list">
              <li><i className="fas fa-check"></i><span>1–5 page modern website</span></li>
              <li><i className="fas fa-check"></i><span>Mobile-first, fast-loading layouts</span></li>
              <li><i className="fas fa-check"></i><span>WhatsApp & call-to-action buttons</span></li>
              <li><i className="fas fa-check"></i><span>Perfect for cafés, salons, gyms & more</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}