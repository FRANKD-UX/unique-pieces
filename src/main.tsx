import { StrictMode, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope/wght.css'
import Gallery from './Gallery'
import Studio from './Studio'
import Icon from './Icon'
import { instagram, media, tiktok, whatsapp } from './content'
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

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className="hero shell" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Custom Rugs &amp; Wall Art</p>
            <h1 id="hero-title"><span>Handmade.</span><span>Custom.</span><span>One of a Kind.</span></h1>
            <p className="hero-description">Turn your name, logo, idea or favourite character into a unique rug for your home, office, studio or any space that deserves personality.</p>
            <div className="hero-actions">
              <a className="button button-cream" href="#studio">Create Your Rug <Icon name="arrow" /></a>
              <a className="button button-outline" href="#collection">View the Collection</a>
            </div>
          </div>
          <div className="hero-art">
            <svg className="rays" aria-hidden="true" viewBox="0 0 73 77"><path d="m4 62 31 9M16 21l28 27M47 4l17 32"/></svg>
            <img src={media('chloe-1246.webp')} srcSet={`${media('chloe-640.webp')} 640w, ${media('chloe-1246.webp')} 1246w`} sizes="(max-width: 650px) 94vw, (max-width: 1050px) 54vw, 57vw" alt="CHLOE heart rug in hot pink with bold black lettering and two lighter pink hearts" width="1246" height="1136" fetchPriority="high" />
          </div>
          <div className="hero-edge" aria-hidden="true" />
        </section>

        <Gallery />
        <Studio />

        <section className="craft shell" aria-labelledby="craft-title">
          <img className="craft-main" src={media('trimming.webp')} width="360" height="640" alt="A trimming tool passes over the pink CHLOE rug" loading="lazy" />
          <div className="craft-copy">
            <p className="eyebrow">The Craftsmanship</p>
            <h2 id="craft-title">From Yarn to Art</h2>
            <p>Each piece is made by hand, starting with your idea. From shaping the design to trimming the yarn, the details make it yours.</p>
          </div>
          <div className="craft-details">
            <img src={media('making.webp')} width="360" height="253" alt="Kamo working on a hot-pink rug" loading="lazy" />
            <img src={media('pink-detail.webp')} width="228" height="169" alt="Close-up of the pink and black yarn on the CHLOE rug" loading="lazy" />
            <img src={media('cream-detail.webp')} width="228" height="219" alt="Cream pile and blue yarn on a logo rug" loading="lazy" />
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
          <img src={media('kamo.webp')} width="240" height="199" alt="Kamo Wynter, founder and maker behind Unique Pieces" loading="lazy" />
          <div>
            <p className="eyebrow">Established 2023</p>
            <h2 id="about-title">Meet the Maker</h2>
            <p>Unique Pieces by Kamo Wynter makes custom rugs and wall art for your home, office or studio.</p>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="shell closing-content">
            <h2 id="closing-title">Let’s Create<br /> Something<br /> Unique<svg className="closing-rays" aria-hidden="true" viewBox="0 0 73 77"><path d="m4 62 31 9M16 21l28 27M47 4l17 32"/></svg></h2>
            <p>Have an idea? Let’s turn it into a statement piece for your home, office or studio.</p>
            <WhatsAppLink />
          </div>
        </section>
      </main>
      <footer className="footer shell">
        <small>Unique Pieces SA (PTY) LTD · By Kamo Wynter</small>
        <SocialLinks />
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
