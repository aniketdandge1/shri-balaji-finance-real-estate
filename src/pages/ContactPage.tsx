import type { FormEvent } from 'react'
import ArrowIcon from '../components/ArrowIcon'
import { instagramUrl, sampleEmail } from '../data/siteContent'

export default function ContactPage() {
  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = encodeURIComponent(`Website inquiry: ${formData.get('topic')}`)
    const message = encodeURIComponent(
      `Name: ${formData.get('name')}\nPhone: ${formData.get('phone')}\nRequirement: ${formData.get('topic')}\n\n${formData.get('message')}`,
    )
    window.location.href = `mailto:${sampleEmail}?subject=${subject}&body=${message}`
  }

  return (
    <main>
      <section aria-labelledby="contact-title" className="contact-section contact-page-section">
        <div className="contact-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="eyebrow"><span /> Your story starts here</p>
        <h1 id="contact-title">Let’s make your<br /><em>next step a good one.</em></h1>
        <p className="contact-description">
          Tell us what you’re looking for. We’re happy to start with a simple conversation.
        </p>
        <div className="contact-layout">
          <div className="contact-info">
            <p className="sample-notice contact-sample-notice">
              Sample contact details — replace before publishing.
            </p>
            <div className="contact-details">
              <div><span>Phone</span><strong>+91 00000 00000</strong></div>
              <div><span>Email</span><strong>{sampleEmail}</strong></div>
              <div><span>Location</span><strong>Your city, India</strong></div>
              <div><span>Hours</span><strong>Mon–Sat, 10:00–18:00</strong></div>
            </div>
            <a className="button button-light contact-instagram" href={instagramUrl} target="_blank" rel="noreferrer">
              Message us on Instagram <ArrowIcon diagonal />
            </a>
            <span className="contact-handle">@shribalajifinanceandrealestate</span>
          </div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <h2>Send an inquiry</h2>
            <p>Sample form — replace the email address above before using.</p>
            <div className="form-row">
              <label>
                Your name
                <input autoComplete="name" name="name" placeholder="e.g. Priya Sharma" required />
              </label>
              <label>
                Phone number
                <input autoComplete="tel" name="phone" placeholder="e.g. +91 98765 43210" required />
              </label>
            </div>
            <label>
              What can we help with?
              <select defaultValue="" name="topic" required>
                <option disabled value="">Select a service</option>
                <option>Financial services</option>
                <option>Real estate</option>
                <option>Insurance services</option>
                <option>Other</option>
              </select>
            </label>
            <label>
              A little about your requirement
              <textarea name="message" placeholder="Add a few details..." rows={4} required />
            </label>
            <button className="button button-primary" type="submit">Prepare email <ArrowIcon /></button>
            <small className="form-disclaimer">
              This opens your email app with a draft; it does not submit data to this website.
            </small>
          </form>
        </div>
      </section>
    </main>
  )
}
