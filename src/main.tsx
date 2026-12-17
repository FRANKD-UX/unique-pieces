import { StrictMode, useRef, useState, type PointerEvent } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import Gallery from './Gallery'
import Studio from './Studio'
import Icon from './Icon'
import { instagram, media, tiktok, whatsapp, whatsappNumber } from './content'
import './styles.css'

const nav = [
  ['Home', 'home'], ['The Collection', 'collection'], ['Custom Studio', 'studio'],
  ['Process', 'process'], ['Pricing', 'pricing'], ['About', 'about'],
]

function WhatsAppLink() {
  return <a className="button button-cream whatsapp-button" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" /> WhatsApp Us</a>
}

function SocialLinks() {
  return <div className="social-links">
    <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label="Unique Pieces on Instagram"><Icon name="instagram" /></a>
    <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label="Unique Pieces on TikTok"><Icon name="tiktok" /></a>
  </div>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  return (
    <header className="header shell" id="home" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <a href="#home" className="brand" aria-label="Unique Pieces home"><img src={media('logo.webp')} width="407" height="339" alt="Unique Pieces, established 2023" /></a>
      <button ref={menuButton} type="button" className="icon-button menu-toggle" aria-expanded={menuOpen} aria-controls="header-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
      <div id="header-menu" className={`header-menu${menuOpen ? ' is-open' : ''}`}>
        <nav aria-label="Main navigation">
          {nav.map(([label, id]) => (
            <a key={id} href={`#${id}`} className={id === 'home' ? 'pink-line' : undefined} onClick={event => {
              setMenuOpen(false)
              if (menuOpen) {
                const section = document.getElementById(id)
                if (section) {
                  section.tabIndex = -1
                  section.focus({ preventScroll: true })
                } else {
                  event.currentTarget.blur()
                }
              }
            }}>{label}</a>
          ))}
        </nav>
        <div className="header-actions"><SocialLinks /><WhatsAppLink /></div>
      </div>
    </header>
  )
}

const orderSteps = [
  { icon: 'whatsapp', title: 'Get in Touch', description: <>Message us on <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram</a>.</> },
  { icon: 'image', title: 'Share Your Idea', description: 'Send a clear picture, logo or concept.' },
  { icon: 'check', title: 'Design Approval', description: 'We review and confirm your design before you order.' },
  { icon: 'card', title: 'Pay a 50% Deposit', description: 'Your deposit secures the order and starts production.' },
  { icon: 'scissors', title: 'We Create', description: 'Allow around 5–7 or 7–10 days, depending on size and design.' },
  { icon: 'box', title: 'Receive Your Rug', description: 'Pay the balance on completion and arrange delivery.' },
]

const yarnColours = ['pink', 'orange', 'yellow', 'lime', 'blue', 'lilac', 'cream']

function YarnLetters({ text, start = 0 }: { text: string; start?: number }) {
  let colourIndex = start
  return [...text].map((letter, index) => (
    /[A-Za-z]/.test(letter)
      ? <span key={index} className={`yarn-${yarnColours[colourIndex++ % yarnColours.length]}`}>{letter}</span>
      : letter
  ))
}

function moveHeroArt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference) and (any-pointer: fine)').matches) return

  const artwork = event.currentTarget
  const bounds = artwork.getBoundingClientRect()
  artwork.style.setProperty('--parallax-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 18}px`)
  artwork.style.setProperty('--parallax-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 14}px`)
}

function resetHeroArt(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--parallax-x')
  event.currentTarget.style.removeProperty('--parallax-y')
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Custom Rugs &amp; Wall Art</p>
            <h1 id="hero-title" aria-label="Handmade. Custom. One of a Kind.">
              <span className="hero-line" aria-hidden="true"><YarnLetters text="Handmade." /></span>
              <span className="hero-line" aria-hidden="true"><YarnLetters text="Custom." start={4} /></span>
              <span className="hero-line" aria-hidden="true"><YarnLetters text="One of a Kind." start={2} /></span>
            </h1>
            <p className="hero-description">Turn your name, logo, idea or favourite character into a unique rug for your home, office, studio or any space that deserves personality.</p>
            <div className="hero-actions">
              <a className="button button-cream" href="#rug-builder">Create Your Rug</a>
              <a className="button button-outline" href="#collection">View the Collection</a>
            </div>
          </div>
          <div className="hero-art" onPointerMove={moveHeroArt} onPointerLeave={resetHeroArt}>
            <img className="hero-flower" src={media('art-flower.webp')} alt="" width="700" height="658" decoding="async" />
            <img className="hero-wave" src={media('art-wave.webp')} alt="" width="760" height="507" decoding="async" />
            <img className="hero-chloe" src={media('chloe-1246.webp')} srcSet={`${media('chloe-640.webp')} 640w, ${media('chloe-1246.webp')} 1246w`} sizes="(max-width: 650px) 65vw, (max-width: 1050px) 41vw, 43vw" alt="CHLOE heart rug in hot pink with bold black lettering and two lighter pink hearts" width="1246" height="1136" fetchPriority="high" />
          </div>
        </section>

        <Gallery />
        <Studio />

        <section className="craft shell" aria-labelledby="craft-title">
          <img className="craft-main" src={media('making.webp')} width="360" height="287" alt="Kamo works on the black lettering of a pink rug" loading="lazy" />
          <div className="craft-copy">
            <p className="eyebrow">The Craftsmanship</p>
            <h2 id="craft-title">From <span className="yarn-orange">Yarn</span> to <span className="yarn-pink">Art</span></h2>
            <p>Each piece is made by hand, starting with your idea. From shaping the design to trimming the yarn, the details make it yours.</p>
          </div>
          <div className="craft-details">
            <img src={media('trimming.webp')} width="360" height="640" alt="Clippers beside black lettering on a pink rug" loading="lazy" />
            <img src={media('pink-detail.webp')} width="228" height="169" alt="Close-up of the pink and black yarn on the CHLOE rug" loading="lazy" />
            <img src={media('cream-detail.webp')} width="276" height="266" alt="Cream pile and blue yarn on a logo rug" loading="lazy" />
          </div>
        </section>

        <section className="order shell" id="process" aria-labelledby="order-title">
          <h2 id="order-title" className="pink-line">How to<br className="desktop-break" /> Order</h2>
          <div className="order-content">
            <ol className="timeline">
              {orderSteps.map((step, index) => (
                <li key={step.title}><span className="step-icon"><Icon name={step.icon} /></span>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <h3>{step.title}</h3><p>{step.description}</p>
                </li>
              ))}
            </ol>
            <p className="fine-print">Confirm availability, lead time and delivery terms with Unique Pieces.</p>
          </div>
        </section>

        <section className="about shell" id="about" aria-labelledby="about-title">
          <img src={media('kamo.webp')} width="306" height="231" alt="Kamo Wynter, founder and maker behind Unique Pieces" loading="lazy" />
          <div>
            <p className="eyebrow">Established 2023</p>
            <h2 id="about-title">Meet the <span className="yarn-lime">Maker</span></h2>
            <p className="maker-name">Kamo Wynter</p>
            <p>Kamo makes custom rugs and wall art for your home, office or studio.</p>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <img className="closing-art closing-art-left" src={media('art-wave.webp')} alt="" width="760" height="507" loading="lazy" decoding="async" />
          <img className="closing-art closing-art-right" src={media('art-flower.webp')} alt="" width="700" height="658" loading="lazy" decoding="async" />
          <div className="shell closing-content">
            <h2 id="closing-title" aria-label="Let’s Create Something Unique">Let’s Create<br /> Something<br /> <span aria-hidden="true"><YarnLetters text="Unique" /></span></h2>
            <p>Have an idea? Let’s turn it into a statement piece for your home, office or studio.</p>
            <WhatsAppLink />
          </div>
        </section>
      </main>
      <footer className="footer shell">
        <div className="footer-identity">
          <strong>Unique Pieces SA (PTY) LTD</strong>
          <small>By Kamo Wynter</small>
        </div>
        <a className="footer-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" /> <span>WhatsApp <strong>{whatsappNumber}</strong></span>
        </a>
        <SocialLinks />
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
