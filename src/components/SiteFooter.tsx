import { Link, NavLink } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import { instagramUrl } from '../data/siteContent'
import ArrowIcon from './ArrowIcon'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link aria-label="Shri Balaji Finance & Real Estate home" className="brand footer-brand" to="/">
        <span className="brand-mark" aria-hidden="true">
          <img src={logoImg} alt="" />
        </span>
        <span className="brand-copy">
          <strong>SHRI BALAJI</strong>
          <small>FINANCE &amp; REAL ESTATE</small>
        </span>
      </Link>
      <p>Finance, real estate &amp; insurance services.</p>
      <nav aria-label="Footer links" className="footer-links">
        <a className="footer-social" href={instagramUrl} target="_blank" rel="noreferrer">
          Instagram <ArrowIcon diagonal />
        </a>
        <NavLink className="footer-social" to="/services#faq">FAQs</NavLink>
      </nav>
      <span className="copyright">© Shri Balaji Finance &amp; Real Estate</span>
    </footer>
  )
}
