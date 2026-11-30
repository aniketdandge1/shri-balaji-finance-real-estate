import { Link } from 'react-router-dom'
import {
  processSteps,
  sampleFaqs,
  sampleProperties,
  sampleReviews,
  services,
} from '../data/siteContent'
import ArrowIcon from './ArrowIcon'
import ServiceIcon from './ServiceIcon'

type PageHeadingProps = {
  eyebrow: string
  title: string
  accent: string
  description: string
}

export function PageHeading({
  eyebrow,
  title,
  accent,
  description,
}: PageHeadingProps) {
  return (
    <div className="page-heading">
      <p className="eyebrow"><span /> {eyebrow}</p>
      <h1>{title}<br /><em>{accent}</em></h1>
      <p className="page-description">{description}</p>
    </div>
  )
}

export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" key={service.number}>
          <div className="card-topline">
            <span>{service.number}</span>
            <span className="service-icon"><ServiceIcon kind={service.icon} /></span>
          </div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <Link aria-label={`Ask about ${service.title}`} to="/contact">
            Ask us about this <ArrowIcon />
          </Link>
        </article>
      ))}
    </div>
  )
}

export function ProcessSteps() {
  return (
    <div className="process-grid">
      {processSteps.map((step) => (
        <article className="process-card" key={step.number}>
          <span className="process-number">{step.number}</span>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
        </article>
      ))}
    </div>
  )
}

export function PropertyCards() {
  return (
    <div className="property-grid">
      {sampleProperties.map((property, index) => (
        <article className="property-card" key={`${property.type}-${index}`}>
          <div className="property-image" aria-hidden="true">
            <span>Property photo</span>
          </div>
          <div className="property-details">
            <span className="property-type">{property.type}</span>
            <h3>{property.location}</h3>
            <p>{property.price}</p>
            <span className="property-status">{property.status}</span>
          </div>
        </article>
      ))}
    </div>
  )
}

export function ReviewCards() {
  return (
    <div className="review-grid">
      {sampleReviews.map((review, index) => (
        <article className="review-card" key={`${review.name}-${index}`}>
          <span className="review-mark" aria-hidden="true">“</span>
          <p>{review.quote}</p>
          <div>
            <strong>{review.name}</strong>
            <small>{review.source}</small>
          </div>
        </article>
      ))}
    </div>
  )
}

export function FrequentlyAskedQuestions() {
  return (
    <section aria-labelledby="faq-title" className="faq-section" id="faq">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span /> Helpful to know</p>
          <h2 id="faq-title">A few common<br /><em>questions.</em></h2>
        </div>
        <p className="section-intro">
          Sample FAQ copy — review every answer and add your actual policies before publishing.
        </p>
      </div>
      <div className="faq-list">
        {sampleFaqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}<span aria-hidden="true">+</span></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
