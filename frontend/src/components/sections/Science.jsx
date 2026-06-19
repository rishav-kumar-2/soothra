import { scienceSteps } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Science() {
  return (
    <section id="science" className="section section-cream">
      <div className="container">
        <p className="section-tag">The Science of Healing</p>
        <h2 className="section-heading">
          Your Body Was
          <br />
          <em>Designed for This.</em>
        </h2>
        <p className="section-subtitle">
          The Endocannabinoid System (ECS) is your body&apos;s master regulator — controlling pain, sleep,
          mood, and immunity. SOOTHRA formulations work in harmony with this natural system.
        </p>
        <div className="science-grid">
          {scienceSteps.map((step, index) => (
            <AnimateOnScroll key={step.number} className="science-step" delay={index * 100}>
              <div className="step-number">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
