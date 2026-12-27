import type { LegalDocument } from '../content/legal'

export function LegalPage({ document: { title, Content } }: { document: LegalDocument }) {
  return (
    <main className="legal legal--page">
      <div className="legal__header">
        <h2>// {title}</h2>
        <a className="legal__close" href="/" aria-label="Zur Startseite">
          ×
        </a>
      </div>
      <div className="legal__body">
        <Content />
      </div>
    </main>
  )
}
