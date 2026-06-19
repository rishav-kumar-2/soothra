export default function About() {
  return (
    <section id="about" className="section section-green">
      <div className="container">
        <div className="split-layout">
          <div className="split-text">
            <p className="section-tag tag-light">The SOOTHRA Philosophy</p>
            <h2 className="section-heading heading-light">
              Ancient Wisdom.
              <br />
              <em>Modern Science.</em>
            </h2>
            <p className="body-text text-light">
              SOOTHRA — derived from the Sanskrit word for &quot;thread&quot; — weaves together 5,000 years of
              Ayurvedic healing knowledge with cutting-edge cannabinoid research.
            </p>
            <p className="body-text text-light">
              Every formulation is crafted under the guidance of licensed physicians, ensuring that the
              profound healing potential of Vijaya (Cannabis) is delivered safely, ethically, and effectively.
            </p>
            <p className="body-text text-light">
              We don&apos;t just sell wellness products. We guide healing journeys.
            </p>
            <a href="#science" className="btn btn-lime">
              Discover the Science →
            </a>
          </div>
          <div className="split-image">
            <img
              src="https://images.unsplash.com/photo-1611241893603-3c359704e0ee?w=600&h=800&fit=crop"
              alt="Ayurvedic botanical ingredients"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
