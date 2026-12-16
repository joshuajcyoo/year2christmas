import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

// Full-screen photo viewer. Closes with the ×, by tapping outside
// the photo, or with the Escape key.
export default function Lightbox({ src, caption, onClose }) {
  const closeRef = useRef(null)
  const [status, setStatus] = useState('loading') // 'loading' | 'loaded' | 'error'

  useEffect(() => {
    const previousFocus = document.activeElement
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)

    // Stop the page behind from scrolling while the photo is open.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={caption ? `Photo: ${caption}` : 'Photo'}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        aria-label="Close photo"
        onClick={onClose}
      >
        ×
      </button>

      <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
        {status === 'loading' && <p className="lightbox__status">Loading photo…</p>}
        {status === 'error' && (
          <p className="lightbox__status">Couldn’t load this photo.</p>
        )}
        {status !== 'error' && (
          <img
            className={`lightbox__img${status === 'loaded' ? ' lightbox__img--loaded' : ''}`}
            src={src}
            alt={caption ?? ''}
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
          />
        )}
        {caption && status === 'loaded' && (
          <figcaption className="lightbox__caption">{caption}</figcaption>
        )}
      </figure>
    </div>,
    document.body,
  )
}
