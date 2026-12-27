import { useEffect, useRef } from 'react'
import type { LegalDocument } from '../content/legal'

interface Props {
  document: LegalDocument
  onClose: () => void
}

export function LegalDialog({ document: { title, Content }, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className="legal legal--dialog"
      aria-labelledby="legal-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      // Only the backdrop reports the dialog itself as the target.
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <div className="legal__header">
        <h2 id="legal-title">// {title}</h2>
        <button type="button" className="legal__close" aria-label="Schließen" onClick={onClose}>
          ×
        </button>
      </div>
      <div className="legal__body">
        <Content />
      </div>
    </dialog>
  )
}
