import { testimonials } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Testimonials() {
  return (
    <section id="stories" className="section section-lavender">
      <div className="container">
        <p className="section-tag">Healing Stories</p>
        <h2 className="section-heading">
          Real Patients.
          <br />
          <em>Real Relief.</em>
        </h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <AnimateOnScroll key={testimonial.name} className="testimonial-card" delay={index * 100}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">&quot;{testimonial.quote}&quot;</p>
              <div className="testimonial-author">
                <span className="author-initials">{testimonial.initials}</span>
                <div>
                  <strong>{testimonial.name}</strong>
                  <br />
                  <span className="condition-tag">{testimonial.condition}</span>
                </div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
