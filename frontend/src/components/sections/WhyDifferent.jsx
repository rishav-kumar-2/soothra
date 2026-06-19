import { compareOthers, compareSoothra } from '../../data/content'

export default function WhyDifferent() {
  return (
    <section className="section section-cream">
      <div className="container">
        <p className="section-tag">The SOOTHRA Difference</p>
        <h2 className="section-heading">
          Not Just a Product.
          <br />
          <em>A Healing Ecosystem.</em>
        </h2>
        <div className="compare-grid">
          <div className="compare-card compare-others">
            <h4>Others</h4>
            <ul>
              {compareOthers.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="compare-card compare-soothra">
            <h4>SOOTHRA</h4>
            <ul>
              {compareSoothra.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
