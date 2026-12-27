import { useState, type MouseEvent } from 'react'
import { impressum, privacyPolicy, type LegalDocument } from '../content/legal'
import { LegalDialog } from './LegalDialog'

export function Footer() {
  const [open, setOpen] = useState<LegalDocument | null>(null)

  // A plain click opens the dialog; cmd/ctrl/shift-click still opens the page.
  const onClick = (event: MouseEvent, document: LegalDocument) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    setOpen(document)
  }

  return (
    <footer className="footer">
      {[impressum, privacyPolicy].map((document) => (
        <a key={document.href} href={document.href} onClick={(event) => onClick(event, document)}>
          {document.title}
        </a>
      ))}
      {open && <LegalDialog document={open} onClose={() => setOpen(null)} />}
    </footer>
  )
}
