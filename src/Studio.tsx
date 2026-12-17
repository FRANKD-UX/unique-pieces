import { useState, type FormEvent } from 'react'
import { designTypes, estimateFor, media, money, priceRows, sizes, whatsapp } from './content'
import Icon from './Icon'

const colours = [
  { name: 'Hot pink', hex: '#ec006b' }, { name: 'Yellow', hex: '#f5c84b' },
  { name: 'Cream', hex: '#f5efe3' }, { name: 'Black', hex: '#242024' },
  { name: 'Purple', hex: '#a585e1' }, { name: 'Blue', hex: '#6cabe9' },
  { name: 'Red', hex: '#ee504a' }, { name: 'Green', hex: '#6cc398' },
]

export default function Studio() {
  const [design, setDesign] = useState('Name / text')
  const [size, setSize] = useState('')
  const [count, setCount] = useState('')
  const [idea, setIdea] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const isName = design === 'Name / text'
  const total = estimateFor(design, size, count)
  const deposit = total === null ? null : total / 2
  const hasEstimate = total !== null && deposit !== null
  const availableSizes = sizes.filter(item => design === 'Self portrait'
    ? item.id === 'portrait' || item.id === 'bespoke'
    : item.id !== 'portrait')
  const quoteOnly = size === 'bespoke' || design === 'Other / bespoke' || (size === 'small' && count === '1–2')
  const previewText = idea.trim() || 'Your name'
  const previewFill = colours.find(colour => colour.name === selected[0])?.hex || '#ec006b'
  const previewInk = colours.find(colour => colour.name === selected[1])?.hex || '#f5efe3'
  const previewBorder = colours.find(colour => colour.name === selected[2])?.hex || '#242024'

  function enquire(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const ideaField = event.currentTarget.elements.namedItem('idea') as HTMLInputElement | HTMLTextAreaElement
    if (!idea.trim()) {
      ideaField.setCustomValidity(isName ? 'Enter the name or text for your rug.' : 'Describe your idea.')
      ideaField.reportValidity()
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
      `Colours: ${palette.join(', ') || 'Please advise'}`,
      `Indicative total: ${hasEstimate ? money(total) : 'Request a quote'}`,
      `50% deposit: ${hasEstimate ? money(deposit) : 'To be confirmed'}`,
      `Remaining balance: ${hasEstimate ? money(total - deposit) : 'To be confirmed'}`,
      ...(notes ? [`Additional details: ${notes}`] : []),
      ...(!isName ? ['I can attach a reference image in this chat.'] : []),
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
              <h2 id="studio-title">Custom<br />Studio</h2>
              <span className="crown" aria-hidden="true"><svg viewBox="0 0 75 53"><path d="M5 45 15 6l13 27L48 11l-7 27 28-8-15 19"/></svg></span>
              <p>Bring your idea to life. Choose a size, colours and style, and get an instant estimate.</p>
              <a className="button button-cream" href="#rug-builder">Design Your Rug <Icon name="arrow" /></a>
            </div>
            <div className="studio-photo">
              <img src={media('rainbow-detail.webp')} width="309" height="278" alt="" loading="lazy" />
            </div>
          </div>
          <section className="pricing" id="pricing" aria-labelledby="pricing-title">
            <p className="eyebrow">Pricing</p>
            <h3 id="pricing-title">Our Custom Rug Sizes</h3>
            <dl className="price-list">
              {priceRows.map(row => <div key={row.label}>
                <dt><strong>{row.label}</strong><span>{row.dimensions}</span></dt><dd>{money(row.amount)}</dd>
              </div>)}
            </dl>
            <p className="fine-print">Indicative prices in South African rand. Final pricing and dimensions are confirmed by Unique Pieces.</p>
          </section>
        </div>
        <form className="builder" id="rug-builder" aria-labelledby="builder-title" onSubmit={enquire}>
          <div className="builder-fields">
            <h3 id="builder-title">Design your rug</h3>
            <div className="fields-grid">
              <label>Design type
                <select value={design} onChange={event => {
                  const next = event.target.value
                  setDesign(next)
                  setIdea('')
                  const ideaField = event.target.form?.elements.namedItem('idea')
                  if (ideaField instanceof HTMLInputElement || ideaField instanceof HTMLTextAreaElement) ideaField.setCustomValidity('')
                  if (next === 'Self portrait') setSize('portrait')
                  else if (next === 'Other / bespoke') setSize('bespoke')
                  else if (size === 'portrait') setSize('')
                }}>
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
                  ? <input name="idea" required maxLength={30} value={idea} placeholder="e.g. Chloe" onChange={event => {
                    event.target.setCustomValidity('')
                    setIdea(event.target.value)
                  }} />
                  : <textarea name="idea" required rows={3} maxLength={300} value={idea} placeholder="Tell us what you have in mind" onChange={event => {
                    event.target.setCustomValidity('')
                    setIdea(event.target.value)
                  }} />}
              </label>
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
              <fieldset className="swatches wide-field">
                <legend>Preferred colours <span className="optional">(optional)</span></legend>
                <div className="swatch-list">
                  {colours.map(colour => <label className="swatch" key={colour.name} title={colour.name}>
                    <input type="checkbox" checked={selected.includes(colour.name)} onChange={event => {
                      setSelected(event.target.checked ? [...selected, colour.name] : selected.filter(name => name !== colour.name))
                    }} />
                    <span className="swatch-chip" style={{ background: colour.hex }}><Icon name="check" /></span>
                    <span className="sr-only">{colour.name}</span>
                  </label>)}
                </div>
              </fieldset>
              <label className="wide-field">Additional details <span className="optional">(optional)</span>
                <textarea name="notes" rows={2} maxLength={400} placeholder="Anything else we should know?" />
              </label>
            </div>
          </div>
          <div className="builder-summary">
            {isName
              ? <figure className="preview">
                <figcaption>Design preview — illustration only</figcaption>
                <div className="preview-stage">
                  <div className="preview-rug" style={{ background: previewFill, color: previewInk, borderColor: previewBorder, fontSize: previewText.length > 16 ? '1.15rem' : undefined }}>{previewText}</div>
                </div>
              </figure>
              : <div className="reference-note"><Icon name="image" /><p>Attach a clear reference photo, logo or sketch in WhatsApp after opening your enquiry.</p></div>}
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
            <p className="fine-print">WhatsApp opens with your draft. Review and send it there.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
