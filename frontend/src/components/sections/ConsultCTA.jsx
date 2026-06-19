import { useRef, useState } from 'react'
import { concernOptions } from '../../data/content'

export default function ConsultCTA() {
  const [submitted, setSubmitted] = useState(false)
  const formRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      formRef.current?.reset()
    }, 4000)
  }

  return (
    <section id="consult" className="section section-cta">
      <div className="container">
        <h2 className="cta-heading">
          Your Healing Journey
          <br />
          <em>Begins Here.</em>
        </h2>
        <p className="cta-sub">
          Book a free, confidential consultation with our medical team. No obligation. No pressure. Just a
          conversation about your wellness.
        </p>
        <form ref={formRef} className="consult-form" id="consult-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input type="text" placeholder="Your Name" required className="form-input" />
            <input type="tel" placeholder="Phone Number" required className="form-input" />
          </div>
          <div className="form-row">
            <input type="email" placeholder="Email Address" className="form-input" />
            <select className="form-input" defaultValue="">
              <option value="">Primary Concern</option>
              {concernOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="btn btn-coral btn-large"
            style={submitted ? { background: '#076b58' } : undefined}
          >
            {submitted ? "✓ Request Received — We'll Call You Shortly" : 'Book Free Consultation'}
          </button>
          <p className="form-note">
            🔒 Your information is confidential and protected under doctor-patient privilege.
          </p>
        </form>
      </div>
    </section>
  )
}
