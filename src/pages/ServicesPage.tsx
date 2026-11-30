import {
  FrequentlyAskedQuestions,
  PageHeading,
  ProcessSteps,
  ServiceCards,
} from '../components/ContentBlocks'

export default function ServicesPage() {
  return (
    <main>
      <PageHeading
        eyebrow="Services"
        title="A few ways we can"
        accent="move forward together."
        description="Explore the areas we can help with. We’ll start by understanding your needs and discussing relevant next steps."
      />
      <section aria-label="Our services" className="services-section page-services">
        <ServiceCards />
        <p className="services-disclaimer">
          Services and eligibility vary. Get in touch to discuss your specific needs and available options.
        </p>
        <p className="services-disclaimer legal-sample">
          Sample disclosure — verify before publishing: information is general and not financial, legal, tax,
          or insurance advice. Terms, eligibility, fees, and approvals depend on the relevant provider.
        </p>
      </section>
      <section aria-labelledby="process-title" className="process-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> A simple place to start</p>
            <h2 id="process-title">A clear path,<br /><em>at your pace.</em></h2>
          </div>
          <p className="section-intro">
            No two situations are the same. Here’s a sample of how a first conversation can work.
          </p>
        </div>
        <ProcessSteps />
      </section>
      <FrequentlyAskedQuestions />
    </main>
  )
}
