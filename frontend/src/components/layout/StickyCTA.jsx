import { useStickyCtaVisible } from '../../hooks/useScrollEffects'

export default function StickyCTA() {
  const visible = useStickyCtaVisible()

  return (
    <div className={`sticky-cta ${visible ? 'visible' : ''}`} id="sticky-cta">
      <a href="#consult" className="sticky-btn">
        Book Free Consultation
      </a>
    </div>
  )
}
