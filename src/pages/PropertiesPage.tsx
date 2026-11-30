import { PageHeading, PropertyCards } from '../components/ContentBlocks'

export default function PropertiesPage() {
  return (
    <main>
      <PageHeading
        eyebrow="Property showcase"
        title="A place to find"
        accent="what fits."
        description="Browse a sample layout for property listings. Contact us with your requirements or to ask about availability."
      />
      <section aria-label="Featured properties" className="properties-section page-properties">
        <p className="sample-notice">Sample listing fields — replace with verified properties before publishing.</p>
        <PropertyCards />
      </section>
    </main>
  )
}
