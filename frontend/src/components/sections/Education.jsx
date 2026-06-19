import { articles } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Education() {
  return (
    <section className="section section-cream">
      <div className="container">
        <p className="section-tag">Knowledge Hub</p>
        <h2 className="section-heading">
          The Science of
          <br />
          <em>Healing.</em>
        </h2>
        <div className="articles-grid">
          {articles.map((article, index) => (
            <AnimateOnScroll key={article.title} as="article" className="article-card" delay={index * 100}>
              <div
                className="article-img"
                style={{ backgroundImage: `url('${article.image}')` }}
              ></div>
              <div className="article-body">
                <span className="article-tag">{article.tag}</span>
                <h4>{article.title}</h4>
                <p>{article.description}</p>
                <a href="#" className="read-more">
                  Read Article →
                </a>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
