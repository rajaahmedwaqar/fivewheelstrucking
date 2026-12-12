import { useCallback, useRef, useState } from 'react'
import { VideoContext } from '../hooks/useVideoModal.js'

// Native <dialog> (focus trap + Esc built in), same markup as the original design.
export function VideoModalProvider({ children }) {
  const dialogRef = useRef(null)
  const openerRef = useRef(null)
  const [video, setVideo] = useState({ src: '', title: 'Video' })

  const openVideo = useCallback((src, title) => {
    openerRef.current = document.activeElement
    setVideo({ src, title })
    dialogRef.current?.showModal()
  }, [])

  const onClose = () => {
    setVideo({ src: '', title: 'Video' }) // removing the iframe stops playback
    openerRef.current?.focus?.()
  }

  const { src, title } = video
  const isPlaceholder = !src || /PLACEHOLDER/i.test(src)

  return (
    <VideoContext.Provider value={{ openVideo }}>
      {children}
      <dialog
        className="modal" id="video-modal" aria-labelledby="modal-title" ref={dialogRef} onClose={onClose}
        onClick={(e) => { if (e.target === dialogRef.current) dialogRef.current.close() }}
      >
        <div className="modal__box">
          <div className="modal__bar">
            <h2 className="modal__title" id="modal-title" style={{ fontSize: '1.5rem' }}>{title}</h2>
            <button className="modal__close" type="button" onClick={() => dialogRef.current?.close()}>
              Close <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal__frame">
            {src && (isPlaceholder ? (
              <div className="modal__soon"><div><strong>Video coming soon</strong>Replace the <code>data-embed</code> URL on this card with a YouTube or Vimeo embed link.</div></div>
            ) : (
              <iframe
                src={src + (src.includes('?') ? '&' : '?') + 'autoplay=1&rel=0'} title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin"
              />
            ))}
          </div>
        </div>
      </dialog>
    </VideoContext.Provider>
  )
}
