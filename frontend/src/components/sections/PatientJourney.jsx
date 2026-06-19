import { Fragment } from 'react'
import { journeySteps } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function PatientJourney() {
  return (
    <section className="section section-white">
      <div className="container">
        <p className="section-tag">Your Healing Journey</p>
        <h2 className="section-heading">
          Four Steps to
          <br />
          <em>Feeling Whole Again.</em>
        </h2>
        <div className="journey-flow">
          {journeySteps.map((step, index) => (
            <Fragment key={step.number}>
              <AnimateOnScroll className="journey-step" delay={index * 100}>
                <div className="journey-num">{step.number}</div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </AnimateOnScroll>
              {index < journeySteps.length - 1 && <div className="journey-connector"></div>}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
