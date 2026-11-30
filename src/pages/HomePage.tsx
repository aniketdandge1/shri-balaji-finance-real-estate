import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'
import ArrowIcon from '../components/ArrowIcon'
import { ServiceCards } from '../components/ContentBlocks'

export default function HomePage() {
  return (
    <main>
      <section aria-labelledby="hero-title" className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A little clarity goes a long way</p>
          <h1 id="hero-title">
            Your next step,
            <br />
            <em>made clearer.</em>
          </h1>
          <p className="hero-description">
            Whether it’s finance, a property decision, or insurance, start with a
            conversation that puts your needs first.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/contact">
              Let’s talk <ArrowIcon />
            </Link>
            <Link className="text-link" to="/services">
              Explore our services <ArrowIcon />
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            <span>Good decisions begin with<br />the right questions.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <img
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85"
              alt="Contemporary home surrounded by greenery"
            />
            <div className="photo-caption">
              <span className="caption-mark" aria-hidden="true">
                <img src={logoImg} alt="" />
              </span>
              <span>
                <strong>Here for your next chapter</strong>
                <small>Let’s find your way forward</small>
              </span>
            </div>
          </div>
          <div className="hero-stamp" aria-label="Here to help">
            <span>HERE TO</span>
            <strong>HELP</strong>
            <svg viewBox="0 0 48 12" aria-hidden="true">
              <path d="M1 6h44m-5-5 5 5-5 5" />
            </svg>
          </div>
          <span className="hero-sparkle sparkle-one" aria-hidden="true">✳</span>
          <span className="hero-sparkle sparkle-two" aria-hidden="true">✳</span>
        </div>
      </section>

      <section aria-label="Our approach" className="approach-strip">
        <span>PERSONAL GUIDANCE</span>
        <i />
        <span>THOUGHTFUL OPTIONS</span>
        <i />
        <span>ONE STEP AT A TIME</span>
      </section>

      <section aria-labelledby="home-services-title" className="services-section home-services">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> How we can help</p>
            <h2 id="home-services-title">A few ways we can<br /><em>move forward together.</em></h2>
          </div>
          <p className="section-intro">
            Every situation is different. Let’s start by understanding yours,
            then talk through the next steps.
          </p>
        </div>
        <ServiceCards />
        <p className="services-disclaimer">
          Services and eligibility vary. Get in touch to discuss your specific needs and available options.
        </p>
        <Link className="text-link home-more-link" to="/services">
          See all services and FAQs <ArrowIcon />
        </Link>
      </section>

      <section className="home-about">
        <p className="eyebrow"><span /> A note from us</p>
        <h2>“It’s not just about finding an answer. It’s about finding the <em>right way forward</em> for you.”</h2>
        <Link className="text-link" to="/about">Get to know us <ArrowIcon /></Link>
      </section>
    </main>
  )
}
