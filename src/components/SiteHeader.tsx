import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import { instagramUrl } from '../data/siteContent'
import ArrowIcon from './ArrowIcon'

function ThemeIcon({ dark }: { dark: boolean }) {
  return dark ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
    </svg>
  )
}

type SiteHeaderProps = {
  isDark: boolean
  onThemeToggle: () => void
}

export default function SiteHeader({ isDark, onThemeToggle }: SiteHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const menuPanelRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!isMenuOpen) return

    const menuButton = menuButtonRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false)
      if (event.key !== 'Tab') return

      const focusableElements = menuPanelRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!focusableElements?.length) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    function handleResize() {
      if (window.innerWidth > 780) setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
      if (window.innerWidth <= 780) menuButton?.focus()
    }
  }, [isMenuOpen])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <>
      <div className="announcement">
        <span className="announcement-dot" />
        Finance · Real estate · Insurance
        <a href={instagramUrl} target="_blank" rel="noreferrer">
          Say hello on Instagram <ArrowIcon diagonal />
        </a>
      </div>

      <header className="site-header">
        <Link aria-label="Shri Balaji Finance & Real Estate home" className="brand" to="/">
          <span className="brand-mark">
            <img src={logoImg} alt="Shri Balaji Finance and Real Estate logo" />
          </span>
          <span className="brand-copy">
            <strong>SHRI BALAJI</strong>
            <small>FINANCE &amp; REAL ESTATE</small>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="main-nav">
          <NavLink end to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/properties">Properties</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink className="nav-contact" to="/contact">
            Contact <ArrowIcon />
          </NavLink>
          <button
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            aria-pressed={isDark}
            className="theme-toggle"
            onClick={onThemeToggle}
            title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
            type="button"
          >
            <ThemeIcon dark={isDark} />
          </button>
        </nav>

        <button
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          aria-pressed={isDark}
          className="theme-toggle mobile-theme-toggle"
          onClick={onThemeToggle}
          title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
          type="button"
        >
          <ThemeIcon dark={isDark} />
        </button>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen((current) => !current)}
          ref={menuButtonRef}
          type="button"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        {isMenuOpen && (
          <div className="mobile-menu-overlay">
            <button
              aria-label="Close navigation menu"
              className="mobile-menu-backdrop"
              onClick={closeMenu}
              type="button"
            />
            <aside
              aria-label="Mobile navigation"
              aria-modal="true"
              className="mobile-menu-panel"
              id="mobile-navigation"
              ref={menuPanelRef}
              role="dialog"
            >
              <div className="mobile-menu-topline">
                <span className="mobile-menu-title">Explore</span>
                <button
                  aria-label="Close navigation menu"
                  className="mobile-menu-close"
                  onClick={closeMenu}
                  ref={closeButtonRef}
                  type="button"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <path d="m6 6 12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <nav aria-label="Mobile navigation" className="mobile-menu-links">
                <NavLink className="mobile-menu-link" end onClick={closeMenu} to="/">
                  Home
                </NavLink>
                <NavLink className="mobile-menu-link" onClick={closeMenu} to="/services">
                  Services
                </NavLink>
                <NavLink className="mobile-menu-link" onClick={closeMenu} to="/properties">
                  Properties
                </NavLink>
                <NavLink className="mobile-menu-link" onClick={closeMenu} to="/about">
                  About
                </NavLink>
                <NavLink className="mobile-menu-link mobile-menu-contact" onClick={closeMenu} to="/contact">
                  Contact <ArrowIcon />
                </NavLink>
              </nav>
            </aside>
          </div>
        )}
      </header>
    </>
  )
}
