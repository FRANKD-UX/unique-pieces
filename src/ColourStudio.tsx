import { useState, type PointerEvent } from 'react'
import Icon from './Icon'

type HSV = { h: number; s: number; v: number }
type Props = {
  isName: boolean
  lettering: string
  background: string
  palette: string[]
  onLettering: (hex: string) => void
  onBackground: (hex: string) => void
  onPalette: (hexes: string[]) => void
}

const presets = ['#EC006B', '#FF725E', '#F5C84B', '#F5EFE3', '#242024', '#A585E1', '#6CABE9', '#1262A3', '#6CC398', '#146E4C', '#B56D42', '#A93B60']
const maxPalette = 12
const clamp = (value: number, max: number) => Math.max(0, Math.min(max, value))

function toHex({ h, s, v }: HSV) {
  const hue = (h % 360) / 60
  const sat = s / 100
  const val = v / 100
  const c = val * sat
  const x = c * (1 - Math.abs(hue % 2 - 1))
  const m = val - c
  const [r, g, b] = hue < 1 ? [c, x, 0] : hue < 2 ? [x, c, 0] : hue < 3 ? [0, c, x] : hue < 4 ? [0, x, c] : hue < 5 ? [x, 0, c] : [c, 0, x]
  return '#' + [r, g, b].map(channel => Math.round((channel + m) * 255).toString(16).padStart(2, '0')).join('').toUpperCase()
}

function fromHex(hex: string): HSV {
  const [r, g, b] = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  let h = 0
  if (delta) {
    if (max === r) h = 60 * (((g - b) / delta) % 6)
    else if (max === g) h = 60 * ((b - r) / delta + 2)
    else h = 60 * ((r - g) / delta + 4)
  }
  return { h: (h + 360) % 360, s: max ? delta / max * 100 : 0, v: max * 100 }
}

const validHex = (value: string) => /^#[0-9a-f]{6}$/i.test(value)

export default function ColourStudio({ isName, lettering, background, palette, onLettering, onBackground, onPalette }: Props) {
  const [hsv, setHsv] = useState(() => fromHex(presets[0]))
  const [hexInput, setHexInput] = useState(presets[0])
  const hex = toHex(hsv)
  const invalid = !validHex(hexInput)

  function update(next: HSV) {
    setHsv(next)
    setHexInput(toHex(next))
  }

  function selectHex(value: string) {
    setHexInput(value)
    if (validHex(value)) setHsv(fromHex(value))
  }

  function moveOnSpectrum(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    update({ ...hsv, s: clamp((event.clientX - rect.left) / rect.width * 100, 100), v: clamp((1 - (event.clientY - rect.top) / rect.height) * 100, 100) })
  }

  return (
    <section className="colour-studio" aria-labelledby="colour-studio-title">
      <div className="colour-studio-intro">
        <h3 id="colour-studio-title">Colour <span className="yarn-pink">studio</span></h3>
        <p>Find your shade, then add it to your palette.</p>
      </div>
      <div className="colour-picker">
        <div className="colour-spectrum" aria-hidden="true" style={{ backgroundColor: `hsl(${hsv.h}, 100%, 50%)` }}
          onPointerDown={event => {
            if (event.button !== 0) return
            event.currentTarget.setPointerCapture(event.pointerId)
            moveOnSpectrum(event)
          }}
          onPointerMove={event => { if (event.currentTarget.hasPointerCapture(event.pointerId)) moveOnSpectrum(event) }}>
          <span className="spectrum-cursor" style={{ left: `${hsv.s}%`, top: `${100 - hsv.v}%`, backgroundColor: hex }} />
        </div>
        <label className="colour-range hue-range">Hue <span>{Math.round(hsv.h)}°</span>
          <input aria-label="Hue" type="range" min="0" max="359" step="1" value={Math.min(359, Math.round(hsv.h))} onChange={event => update({ ...hsv, h: Number(event.target.value) })} />
        </label>
        <div className="colour-tuning">
          <label className="colour-range">Saturation <span>{Math.round(hsv.s)}%</span>
            <input aria-label="Saturation" type="range" min="0" max="100" value={Math.round(hsv.s)} onChange={event => update({ ...hsv, s: Number(event.target.value) })} />
          </label>
          <label className="colour-range">Brightness <span>{Math.round(hsv.v)}%</span>
            <input aria-label="Brightness" type="range" min="0" max="100" value={Math.round(hsv.v)} onChange={event => update({ ...hsv, v: Number(event.target.value) })} />
          </label>
        </div>
        <div className="hex-row">
          <span className="current-colour" aria-hidden="true" style={{ backgroundColor: hex }} />
          <label>HEX colour
            <input type="text" aria-label="HEX colour" value={hexInput} maxLength={7} spellCheck={false} autoComplete="off" aria-invalid={invalid}
              onChange={event => selectHex(event.target.value.toUpperCase())}
              onKeyDown={event => { if (event.key === 'Enter') event.preventDefault() }} />
          </label>
        </div>
        {invalid && <p className="fine-print field-error">Enter a six-digit HEX colour, e.g. #EC006B.</p>}
        <div className="preset-row" role="group" aria-label="Quick colours">
          {presets.map(preset => <button key={preset} type="button" className="preset-colour" aria-label={`Pick ${preset}`} aria-pressed={hex === preset} onClick={() => selectHex(preset)}><span style={{ backgroundColor: preset }} /></button>)}
        </div>
        <div className="palette-actions">
          {isName && <>
            <button type="button" className="button button-outline" disabled={invalid} onClick={() => onLettering(hex)}>Set lettering</button>
            <button type="button" className="button button-outline" disabled={invalid} onClick={() => onBackground(hex)}>Set background</button>
          </>}
          <button type="button" className="button button-cream" disabled={invalid || palette.includes(hex) || palette.length >= maxPalette} onClick={() => onPalette([...palette, hex])}>Add colour</button>
        </div>
      </div>
      <div className="selected-palette" aria-label="Selected palette">
        <h4>Your palette</h4>
        {isName && <div className="role-colours">
          {([{ label: 'Lettering', value: lettering, clear: onLettering }, { label: 'Background', value: background, clear: onBackground }]).map(role => <div className="role-colour" key={role.label}>
            <span className="role-chip" style={role.value ? { backgroundColor: role.value } : undefined} />
            <span><strong>{role.label}</strong><small>{role.value || 'Not specified'}</small></span>
            {role.value && <button type="button" aria-label={`Remove ${role.label.toLowerCase()} colour`} className="palette-remove" onClick={() => role.clear('')}><Icon name="close" /></button>}
          </div>)}
        </div>}
        {palette.length > 0 ? <ul className="palette-list">
          {palette.map(colour => <li key={colour}>
            <span className="palette-chip" style={{ backgroundColor: colour }} />
            <span>{colour}</span>
            <button type="button" className="palette-remove" aria-label={`Remove colour ${colour}`} onClick={() => onPalette(palette.filter(value => value !== colour))}><Icon name="close" /></button>
          </li>)}
        </ul> : <p className="fine-print">No additional colours selected.</p>}
        {palette.length >= maxPalette && <p className="fine-print">You can select up to {maxPalette} additional shades. Describe any others in your notes.</p>}
        <p className="fine-print">Screen colours are a guide; the maker confirms the closest available yarn.</p>
      </div>
    </section>
  )
}
