import { ProcessSteps, ReviewCards } from '../components/ContentBlocks'

export default function AboutPage() {
  return (
    <main>
      <section aria-labelledby="about-title" className="about-section about-page-section">
        <div className="about-ornament" aria-hidden="true">✳</div>
        <div className="about-label">
          <span className="about-rule" />
          <span>A NOTE FROM US</span>
        </div>
        <div className="about-content">
          <h1 id="about-title">
            “It’s not just about finding an answer.
            It’s about finding the <em>right way forward</em> for you.”
          </h1>
          <div className="about-byline">
            <span className="byline-avatar" aria-hidden="true">S</span>
            <span><strong>Shanu Chanderiya</strong><small>Shri Balaji Finance &amp; Real Estate</small></span>
          </div>
        </div>
      </section>
      <section aria-labelledby="approach-title" className="process-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Our approach</p>
            <h2 id="approach-title">Good decisions begin<br /><em>with a conversation.</em></h2>
          </div>
          <p className="section-intro">
            We aim to offer personal guidance, thoughtful options, and support one step at a time.
          </p>
        </div>
        <ProcessSteps />
      </section>
      <section aria-labelledby="reviews-title" className="reviews-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> Kind words</p>
            <h2 id="reviews-title">Experiences from<br /><em>people we’ve helped.</em></h2>
          </div>
          <p className="section-intro">
            Only publish genuine reviews with permission. These cards are placeholders, not customer testimonials.
          </p>
        </div>
        <ReviewCards />
      </section>
    </main>
  )
}
