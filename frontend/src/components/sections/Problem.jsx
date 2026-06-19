import { problems } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Problem() {
  return (
    <section id="problem" className="section section-cream">
      <div className="container">
        <p className="section-tag">The Modern Wellness Crisis</p>
        <h2 className="section-heading">
          Millions Suffer in Silence.
          <br />
          <em>You Don&apos;t Have To.</em>
        </h2>
        <div className="problem-grid">
          {problems.map((problem, index) => (
            <AnimateOnScroll key={problem.title} className="problem-card" delay={index * 100}>
              <div className="problem-icon">{problem.icon}</div>
              <h3>{problem.title}</h3>
              <p>{problem.description}</p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
