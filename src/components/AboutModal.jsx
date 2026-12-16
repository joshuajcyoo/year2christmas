import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { toParagraphs } from '../text.js'

// Pop-up styled like Year 1's About modal. Closes with the ×,
// by tapping outside it, or with the Escape key.
export default function AboutModal({ title, message, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    // Stop the page behind from scrolling while the pop-up is open.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          aria-label="Close"
          onClick={onClose}
        >
          ×
        </button>
        <h2 id="modal-title" className="modal__title">
          {title}
        </h2>
        {toParagraphs(message).map((text, i) => (
          <p key={i} className="modal__text">
            {text}
          </p>
        ))}
      </div>
    </div>,
    document.body,
  )
}
