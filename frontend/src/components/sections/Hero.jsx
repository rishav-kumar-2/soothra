import { trustBadges } from '../../data/content'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero-bg"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <p className="hero-tag">Doctor-Guided Cannabinoid Wellness</p>
        <h1>
          Heal Naturally.
          <br />
          <em>Live Fully.</em>
        </h1>
        <p className="hero-sub">
          Ancient Ayurvedic wisdom meets modern clinical science.
          <br />
          Your healing journey begins with a conversation.
        </p>
        <div className="hero-actions">
          <a href="#consult" className="btn btn-primary">
            Book Free Consultation
          </a>
          <a href="#about" className="btn btn-ghost">
            Explore the Science
          </a>
        </div>
        <div className="hero-trust">
          {trustBadges.map(({ icon, label }) => (
            <div key={label} className="trust-badge">
              <span className="trust-icon">{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll to Explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  )
}
