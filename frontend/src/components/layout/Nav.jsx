import { useState } from 'react'
import { navLinks } from '../../data/content'
import { useActiveSection, useNavScrolled } from '../../hooks/useScrollEffects'

const SECTION_IDS = ['hero', 'about', 'science', 'products', 'doctors', 'stories']

export default function Nav({ onMobileMenuToggle }) {
  const scrolled = useNavScrolled()
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <nav id="main-nav" className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#hero" className="nav-logo">
        SOOTHRA
      </a>
      <div className="nav-links" id="nav-links">
        {navLinks.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            className={`nav-link ${activeId === href.slice(1) ? 'active' : ''}`}
          >
            {label}
          </a>
        ))}
      </div>
      <a href="#consult" className="nav-cta">
        Book Consultation
      </a>
      <button
        className="hamburger"
        id="hamburger"
        aria-label="Menu"
        onClick={onMobileMenuToggle}
        type="button"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  )
}

export function MobileMenu({ open, onClose }) {
  return (
    <div className={`mobile-menu ${open ? 'open' : ''}`} id="mobile-menu">
      {navLinks.map(({ href, label }) => (
        <a key={href} href={href} onClick={onClose}>
          {label}
        </a>
      ))}
      <a href="#consult" className="mobile-cta" onClick={onClose}>
        Book Consultation
      </a>
    </div>
  )
}

export function useMobileMenu() {
  const [open, setOpen] = useState(false)

  const toggle = () => {
    setOpen((prev) => {
      document.body.style.overflow = !prev ? 'hidden' : ''
      return !prev
    })
  }

  const close = () => {
    setOpen(false)
    document.body.style.overflow = ''
  }

  return { open, toggle, close }
}
