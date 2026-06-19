import { complianceBadges, doctors } from '../../data/content'
import AnimateOnScroll from '../ui/AnimateOnScroll'

export default function Doctors() {
  return (
    <section id="doctors" className="section section-green">
      <div className="container">
        <p className="section-tag tag-light">Medical Excellence</p>
        <h2 className="section-heading heading-light">
          Prescription-First.
          <br />
          <em>Always.</em>
        </h2>
        <p className="section-subtitle text-light">
          Every SOOTHRA product is prescribed by licensed AYUSH physicians. No self-medication. No
          shortcuts. Just safe, guided healing.
        </p>
        <div className="doctors-grid">
          {doctors.map((doctor, index) => (
            <AnimateOnScroll key={doctor.name} className="doctor-card" delay={index * 100}>
              <div className="doctor-img">
                <img src={doctor.image} alt={doctor.name} loading="lazy" />
              </div>
              <h4>{doctor.name}</h4>
              <p className="doctor-spec">{doctor.spec}</p>
              <p className="doctor-exp">{doctor.exp}</p>
            </AnimateOnScroll>
          ))}
        </div>
        <div className="compliance-badges">
          {complianceBadges.map((badge) => (
            <div key={badge} className="comp-badge">
              {badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
