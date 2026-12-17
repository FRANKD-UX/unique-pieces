import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { designTypes, estimateFor, media, money, priceRows, sizes, whatsapp } from './content'
import Icon from './Icon'
import ColourStudio from './ColourStudio'

const shapes = [
  { id: 'any', label: 'Any shape' },
  { id: 'heart', label: 'Heart' },
  { id: 'oval', label: 'Oval' },
  { id: 'rectangle', label: 'Rectangle' },
  { id: 'custom', label: 'Custom' },
] as const

type Reference = { file: File; url: string }
const acceptedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const maxReferenceBytes = 10 * 1024 * 1024

export default function Studio() {
  const builder = useRef<HTMLFormElement>(null)
  const standardDesign = useRef('Name / text')
  const [design, setDesign] = useState(standardDesign.current)
  const [size, setSize] = useState('')
  const [count, setCount] = useState('')
  const [ideas, setIdeas] = useState<Record<string, string>>({})
  const [shape, setShape] = useState<(typeof shapes)[number]['id']>('any')
  const [shapeDescription, setShapeDescription] = useState('')
  const [lettering, setLettering] = useState('')
  const [background, setBackground] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [reference, setReference] = useState<Reference | null>(null)
  const [referenceMessage, setReferenceMessage] = useState('')
  const referenceInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const url = reference?.url
    return () => { if (url) URL.revokeObjectURL(url) }
  }, [reference])

  const isName = design === 'Name / text'
  const idea = ideas[design] ?? ''
  const total = estimateFor(design, size, count)
  const deposit = total === null ? null : total / 2
  const hasEstimate = total !== null && deposit !== null
  const availableSizes = sizes.filter(item => design === 'Self portrait'
    ? item.id === 'portrait' || item.id === 'bespoke'
    : item.id !== 'portrait')
  const quoteOnly = size === 'bespoke' || design === 'Other / bespoke' || (size === 'small' && count === '1–2')

  function changeDesign(next: string) {
    setDesign(next)
    if (next === 'Self portrait') {
      setSize('portrait')
    } else if (next === 'Other / bespoke') {
      setSize('bespoke')
    } else {
      standardDesign.current = next
      if (size === 'portrait') setSize('')
    }
  }

  function usePrice(row: (typeof priceRows)[number]) {
    setDesign(row.size === 'portrait' ? 'Self portrait' : standardDesign.current)
    setSize(row.size)
    if (row.count) setCount(row.count)

    if (window.location.hash !== '#rug-builder') {
      window.history.pushState(null, '', '#rug-builder')
    }
    builder.current?.focus({ preventScroll: true })
    builder.current?.scrollIntoView({ block: 'start' })
  }

  function changeIdea(field: HTMLInputElement | HTMLTextAreaElement) {
    field.setCustomValidity('')
    const value = field.value
    setIdeas(previous => ({ ...previous, [design]: value }))
  }

  function chooseReference(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    if (!file) return
    if (!acceptedImages.includes(file.type) || file.size === 0 || file.size > maxReferenceBytes) {
      setReference(null)
      setReferenceMessage('Choose a JPG, PNG, GIF or WebP image up to 10 MB.')
      event.currentTarget.value = ''
      return
    }
    setReference({ file, url: URL.createObjectURL(file) })
    const customShapeField = builder.current?.elements.namedItem('customShape') as HTMLTextAreaElement | null
    customShapeField?.setCustomValidity('')
    setReferenceMessage('')
  }

  function removeReference() {
    setReference(null)
    setReferenceMessage('')
    if (referenceInput.current) referenceInput.current.value = ''
  }

  const canShareReference = reference !== null && typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' && navigator.canShare({ files: [reference.file] })

  async function shareReference() {
    if (!reference || !canShareReference) return
    try {
      await navigator.share({ files: [reference.file], text: 'Reference image for my Unique Pieces rug enquiry.' })
      setReferenceMessage('If you shared the image to Unique Pieces, you can now send your enquiry details in WhatsApp.')
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setReferenceMessage('Could not open sharing. Attach the image manually in your WhatsApp chat.')
      }
    }
  }

  function enquire(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const ideaField = event.currentTarget.elements.namedItem('idea') as HTMLInputElement | HTMLTextAreaElement
    if (!idea.trim()) {
      ideaField.setCustomValidity(isName ? 'Enter the name or text for your rug.' : 'Describe your idea.')
      ideaField.reportValidity()
      return
    }
    const customShapeField = event.currentTarget.elements.namedItem('customShape') as HTMLTextAreaElement | null
    if (shape === 'custom' && !shapeDescription.trim() && !reference && customShapeField) {
      customShapeField.setCustomValidity('Describe your preferred shape or select a reference image.')
      customShapeField.reportValidity()
      return
    }
    const fields = new FormData(event.currentTarget)
    const notes = String(fields.get('notes') ?? '').trim()
    const palette = [...selected, String(fields.get('otherColours') ?? '').trim()].filter(Boolean)
    const message = [
      'Hi Unique Pieces! I’d like to enquire about a custom rug.',
      '',
      `Design: ${design}`,
      `${isName ? 'Name / text' : 'Idea'}: ${idea.trim()}`,
      `Size: ${sizes.find(item => item.id === size)?.label ?? 'Please advise'}`,
      `Colour count: ${count || 'Please advise'}`,
      ...(shape !== 'any' ? [`Preferred shape: ${shapes.find(option => option.id === shape)?.label} (please confirm availability)`] : []),
      ...(shape === 'custom' && shapeDescription.trim() ? [`Custom shape details: ${shapeDescription.trim()}`] : []),
      ...(isName && lettering ? [`Lettering colour: ${lettering}`] : []),
      ...(isName && background ? [`Background colour: ${background}`] : []),
      `Colours: ${palette.join(', ') || 'Please advise'}`,
      `Indicative total: ${hasEstimate ? money(total) : 'Request a quote'}`,
      `50% deposit: ${hasEstimate ? money(deposit) : 'To be confirmed'}`,
      `Remaining balance: ${hasEstimate ? money(total - deposit) : 'To be confirmed'}`,
      ...(notes ? [`Additional details: ${notes}`] : []),
      ...(reference ? ['I have a reference image to attach in this chat.'] : !isName || shape === 'custom' ? ['I can attach a reference image in this chat.'] : []),
      '',
      'Please confirm pricing and lead time.',
    ].join('\n')
    const url = new URL(whatsapp)
    url.searchParams.set('text', message)
    window.open(url.href, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="studio" className="studio" aria-labelledby="studio-title">
      <div className="shell">
        <div className="studio-top">
          <div className="studio-feature">
            <div className="studio-intro">
              <h2 id="studio-title">Custom<br /><span className="yarn-lilac">Studio</span></h2>
              <p>Bring your <span className="yarn-yellow">idea to life</span>. Choose a size, colours and style, and get an instant estimate.</p>
              <a className="button button-cream" href="#rug-builder">Design Your Rug</a>
            </div>
            <img className="studio-art" src={media('art-studio.webp')} alt="" width="680" height="680" loading="lazy" decoding="async" />
          </div>
          <section className="pricing" id="pricing" aria-labelledby="pricing-title">
            <p className="eyebrow">Pricing</p>
            <h3 id="pricing-title">Our Custom Rug Sizes</h3>
            <p className="pricing-instruction">Select a row to use it in the Studio.</p>
            <ul className="price-list">
              {priceRows.map(row => (
                <li key={row.label}>
                  <button className="price-option" type="button" aria-pressed={total === row.amount} aria-controls="rug-builder" onClick={() => usePrice(row)}>
                    <span className="price-option-details"><strong>{row.label}</strong><span>{row.dimensions}</span></span>
                    <span className="price-amount">{money(row.amount)}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="fine-print">Indicative prices in South African rand. Unique Pieces confirms the final quote and dimensions.</p>
          </section>
        </div>

        <form className="builder" id="rug-builder" ref={builder} tabIndex={-1} aria-labelledby="builder-title" onSubmit={enquire}>
          <div className="builder-fields">
            <h3 id="builder-title">Design your rug</h3>
            <div className="fields-grid">
              <label>Design type
                <select value={design} onChange={event => changeDesign(event.target.value)}>
                  {designTypes.map(type => <option key={type}>{type}</option>)}
                </select>
              </label>
              <label>Rug size / category
                <select value={size} onChange={event => setSize(event.target.value)} required>
                  <option value="">Choose a size</option>
                  {availableSizes.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                </select>
              </label>
              <label className="wide-field">{isName ? 'Name or text' : 'Describe your idea'}
                {isName
                  ? <input key={design} name="idea" required maxLength={30} value={idea} placeholder="e.g. Chloe" onChange={event => changeIdea(event.currentTarget)} />
                  : <textarea key={design} name="idea" required rows={3} maxLength={300} value={idea} placeholder="Tell us what you have in mind" onChange={event => changeIdea(event.currentTarget)} />}
              </label>
              <fieldset className="shape-picker wide-field" aria-describedby="shape-note">
                <legend>Preferred shape</legend>
                <div className="shape-options">
                  {shapes.map(option => (
                    <label className="shape-option" key={option.id}>
                      <input type="radio" name="rug-shape" value={option.id} checked={shape === option.id} onChange={() => setShape(option.id)} />
                      <span>{option.id !== 'any' && option.id !== 'custom' && <Icon name={option.id} />}{option.label}</span>
                    </label>
                  ))}
                </div>
                <p className="fine-print" id="shape-note">Unique Pieces will confirm shape availability for your design.</p>
              </fieldset>
              {shape === 'custom' && <label className="wide-field">Describe your custom shape <span className="optional">(or add a reference image)</span>
                <textarea name="customShape" rows={3} maxLength={300} value={shapeDescription} placeholder="e.g. Follow the outline of my logo, with rounded edges" onChange={event => {
                  event.currentTarget.setCustomValidity('')
                  setShapeDescription(event.target.value)
                }} />
              </label>}
              <label>Number of colours
                <select value={count} onChange={event => setCount(event.target.value)} required>
                  <option value="">Choose a count</option>
                  <option value="1–2">1–2 colours</option>
                  <option value="3">3 colours</option>
                  <option value="4+">4+ colours</option>
                </select>
              </label>
              <label>Other colours <span className="optional">(optional)</span>
                <input name="otherColours" maxLength={100} placeholder="e.g. dusty rose" />
              </label>
              <label className="wide-field">Additional details <span className="optional">(optional)</span>
                <textarea name="notes" rows={2} maxLength={400} placeholder="Anything else we should know?" />
              </label>
              <div className="reference-picker wide-field">
                <h4>Reference image <span className="optional">(optional)</span></h4>
                <p className="fine-print">Add a photo, sketch or logo to guide your enquiry. It stays on this device, not on our server.</p>
                <label className="reference-select button button-outline"><Icon name="image" /> {reference ? 'Change image' : 'Choose image'}
                  <input ref={referenceInput} className="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/gif" aria-label="Reference image" onChange={chooseReference} />
                </label>
                {reference && <div className="reference-selected">
                  <img src={reference.url} alt="Selected reference image" onError={() => {
                    removeReference()
                    setReferenceMessage('That image could not be previewed. Try another image.')
                  }} />
                  <div>
                    <p className="reference-name">{reference.file.name}</p>
                    <p className="fine-print">Attach it in WhatsApp; it will not be carried over automatically.</p>
                    <div className="reference-actions">
                      {canShareReference && <button type="button" className="button button-outline" onClick={shareReference}>Share image</button>}
                      <button type="button" className="button button-outline" onClick={removeReference}>Remove image</button>
                    </div>
                    {canShareReference && <p className="fine-print">Sharing opens your device’s share menu. Select WhatsApp and Unique Pieces.</p>}
                  </div>
                </div>}
                {referenceMessage && <p className="fine-print" role="status">{referenceMessage}</p>}
                <p className="fine-print">Attach a clear reference photo in WhatsApp after opening your enquiry. JPG, PNG, GIF or WebP, up to 10 MB.</p>
              </div>
            </div>
          </div>
          <div className="builder-sidebar">
            <ColourStudio isName={isName} lettering={lettering} background={background} palette={selected} onLettering={setLettering} onBackground={setBackground} onPalette={setSelected} />
            <div className="builder-summary">
              <div className="estimate" aria-live="polite" aria-atomic="true">
                {hasEstimate
                  ? <dl>
                    <div className="estimate-total"><dt>Indicative total</dt><dd>{money(total)}</dd></div>
                    <div><dt>50% deposit</dt><dd>{money(deposit)}</dd></div>
                    <div><dt>Remaining balance</dt><dd>{money(total - deposit)}</dd></div>
                  </dl>
                  : <p className="estimate-empty">{quoteOnly ? 'Request a quote' : 'Choose a size and colour count for an estimate.'}</p>}
                <p className="fine-print">Unique Pieces confirms your final quote before you order.</p>
              </div>
              <button className="button button-cream whatsapp-button" type="submit"><Icon name="whatsapp" /> Enquire on WhatsApp</button>
              <p className="fine-print">WhatsApp opens with your text draft. Review it, attach your reference image if you have one, then send.</p>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}
