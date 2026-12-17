import { useEffect, useRef, useState } from 'react'
import { collection, media } from './content'
import Icon from './Icon'

export default function Gallery() {
  const rail = useRef<HTMLUListElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState(0)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const current = collection[active]

  useEffect(() => {
    const list = rail.current
    if (!list) return
    const observer = new ResizeObserver(() => {
      setAtStart(list.scrollLeft <= 1)
      setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 2)
    })
    observer.observe(list)
    return () => observer.disconnect()
  }, [])

  function move(direction: number) {
    setActive(index => (index + direction + collection.length) % collection.length)
  }

  function scroll(direction: number) {
    const list = rail.current
    const first = list?.children[0]
    const second = list?.children[1]
    if (list && first instanceof HTMLElement && second instanceof HTMLElement) {
      list.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) })
    }
  }

  return (
    <section className="collection shell" id="collection" aria-labelledby="collection-title">
      <div className="collection-intro">
        <h2 id="collection-title">The<br className="desktop-break" /> Collection</h2>
        <p>A showcase of our <span className="yarn-pink">custom rugs</span> and <span className="yarn-yellow">wall art</span>.</p>
        <div className="collection-actions">
          <button type="button" className="text-action pink-line yarn-blue" onClick={() => rail.current?.querySelector('button')?.focus()}>
            Explore the Gallery
          </button>
          <div className="gallery-controls" role="group" aria-label="Gallery scroll controls">
            <button className="icon-button" type="button" aria-label="Scroll gallery left" aria-controls="gallery-rail" aria-disabled={atStart} onClick={() => { if (!atStart) scroll(-1) }}><Icon name="left" /></button>
            <button className="icon-button" type="button" aria-label="Scroll gallery right" aria-controls="gallery-rail" aria-disabled={atEnd} onClick={() => { if (!atEnd) scroll(1) }}><Icon name="arrow" /></button>
          </div>
        </div>
      </div>
      <ul id="gallery-rail" className="gallery-rail" ref={rail} onScroll={event => {
        const list = event.currentTarget
        setAtStart(list.scrollLeft <= 1)
        setAtEnd(list.scrollLeft + list.clientWidth >= list.scrollWidth - 2)
      }}>
        {collection.map((piece, index) => (
          <li key={piece.file}>
            <button className="gallery-item" type="button" aria-label={`View ${piece.title}`} onClick={event => {
              opener.current = event.currentTarget
              setActive(index)
              dialog.current?.showModal()
            }}>
              <img src={media(`${piece.file}.webp`)} srcSet={`${media(`${piece.file}-240.webp`)} 240w, ${media(`${piece.file}.webp`)} ${piece.width}w`} sizes="(max-width: 650px) 57vw, (max-width: 850px) 24vw, 20vw" width={piece.width} height={piece.height} style={{ objectPosition: piece.position }} alt={piece.alt} loading="lazy" decoding="async" />
              <span className="gallery-label">{piece.title}<Icon name="zoom" /></span>
            </button>
          </li>
        ))}
      </ul>
      <dialog className="lightbox" ref={dialog} aria-label="Collection lightbox" onClose={() => opener.current?.focus()} onClick={event => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }} onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}>
        <div className="lightbox-content">
          <button className="icon-button lightbox-close" type="button" autoFocus aria-label="Close gallery" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          {<img src={media(`${current.file}.webp`)} width={current.width} height={current.height} alt={current.alt} loading="lazy" />}
          <div className="lightbox-footer">
            <button className="icon-button" type="button" aria-label="Previous piece" onClick={() => move(-1)}><Icon name="left" /></button>
            <p aria-live="polite"><strong>{current.title}</strong><span>{current.format} · {active + 1} / {collection.length}</span></p>
            <button className="icon-button" type="button" aria-label="Next piece" onClick={() => move(1)}><Icon name="arrow" /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
