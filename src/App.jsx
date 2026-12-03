import { useEffect, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  ArrowsClockwise,
  Bank,
  Briefcase,
  Buildings,
  ChartLineUp,
  CheckCircle,
  FileText,
  GlobeHemisphereWest,
  Handshake,
  List,
  PaperPlaneTilt,
  ShieldCheck,
  UsersThree,
  X,
} from '@phosphor-icons/react'
import { differentiators, impact, navItems, sectors, services } from './content'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const icons = {
  bank: Bank,
  briefcase: Briefcase,
  buildings: Buildings,
  chart: ChartLineUp,
  cycle: ArrowsClockwise,
  file: FileText,
  globe: GlobeHemisphereWest,
  handshake: Handshake,
  shield: ShieldCheck,
  users: UsersThree,
}

const marqueeItems = ['U.S. GAAP', 'IFRS', 'Development finance', 'Operational excellence', 'Governance', 'Project management']
const accessibilityKey = 'sjl-accessibility-settings'
const textSizes = [100, 125, 150, 175, 200]
const defaultAccessibility = { textSize: 100, highContrast: false, extraSpacing: false, reducedMotion: false }

function readAccessibilitySettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(accessibilityKey))
    if (!saved || !textSizes.includes(saved.textSize)) return defaultAccessibility
    return {
      textSize: saved.textSize,
      highContrast: saved.highContrast === true,
      extraSpacing: saved.extraSpacing === true,
      reducedMotion: saved.reducedMotion === true,
    }
  } catch {
    return defaultAccessibility
  }
}

function AccessibilityMenu({ settings, onChange }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef(null)
  const sizeIndex = textSizes.indexOf(settings.textSize)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  const change = (key, value) => onChange((current) => ({ ...current, [key]: value }))

  return <div className="accessibility-tools">
    <button className="accessibility-trigger" type="button" ref={trigger} aria-expanded={open} aria-controls={open ? 'accessibility-panel' : undefined} onClick={() => setOpen((value) => !value)}>
      <span className="accessibility-symbol" aria-hidden="true">Aa</span>
      <span>Accessibility options</span>
    </button>
    {open && <section className="accessibility-panel" id="accessibility-panel" aria-labelledby="accessibility-title">
      <div className="accessibility-panel-heading">
        <h2 id="accessibility-title">Accessibility settings</h2>
        <button type="button" aria-label="Close accessibility settings" onClick={() => { setOpen(false); trigger.current?.focus() }}><X aria-hidden="true" /></button>
      </div>
      <p>Adjust how this page looks and moves.</p>
      <div className="accessibility-size">
        <span>Text size</span>
        <div>
          <button type="button" aria-label="Decrease text size" disabled={sizeIndex === 0} onClick={() => change('textSize', textSizes[sizeIndex - 1])}>A−</button>
          <output aria-live="polite">{settings.textSize}%</output>
          <button type="button" aria-label="Increase text size" disabled={sizeIndex === textSizes.length - 1} onClick={() => change('textSize', textSizes[sizeIndex + 1])}>A+</button>
        </div>
      </div>
      <label className="accessibility-option"><input type="checkbox" checked={settings.highContrast} onChange={(event) => change('highContrast', event.target.checked)} />High contrast</label>
      <label className="accessibility-option"><input type="checkbox" checked={settings.extraSpacing} onChange={(event) => change('extraSpacing', event.target.checked)} />Extra text spacing</label>
      <label className="accessibility-option"><input type="checkbox" checked={settings.reducedMotion} onChange={(event) => change('reducedMotion', event.target.checked)} />Reduce motion</label>
      <button className="accessibility-reset" type="button" onClick={() => onChange(defaultAccessibility)}>Reset accessibility settings</button>
    </section>}
  </div>
}

function MotionWords({ children }) {
  return children
}

function Logo() {
  return (
    <a className="logo" href="/?view=home" aria-label="SJL Accounting Advice Hub — Home">
      <span className="logo-mark">SJL</span>
      <span className="logo-name">Accounting<br />Advice Hub</span>
    </a>
  )
}

function Header({ onMeeting }) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="site-header">
      <Logo />
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map(([label, id]) => <a key={id} href={`/?view=${id === 'why-sjl' ? 'services' : id === 'impact' ? 'experience' : id}`}>{label}</a>)}
      </nav>
      <button className="header-cta" type="button" onClick={onMeeting}>Request a consultation</button>
      <button
        className="menu-button"
        ref={menuButton}
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
      </button>
      {open && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navItems.map(([label, id]) => (
            <a key={id} href={`/?view=${id === 'why-sjl' ? 'services' : id === 'impact' ? 'experience' : id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <button type="button" onClick={() => { setOpen(false); onMeeting() }}>Request a consultation</button>
        </nav>
      )}
    </header>
  )
}

function ArrowButton({ children, variant = 'gold', onClick, href }) {
  const className = `arrow-button arrow-button--${variant}`
  const content = <>{children}<ArrowRight weight="light" aria-hidden="true" /></>
  return href
    ? <a className={className} href={href}>{content}</a>
    : <button className={className} type="button" onClick={onClick}>{content}</button>
}

function Hero({ onMeeting }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-network" aria-hidden="true" />
      <div className="hero-content">
        <p className="hero-tagline">Navigating Accounting Standards with Global Expertise</p>
        <h1 id="hero-title">Financial transparency that strengthens <em>global institutions.</em></h1>
        <p className="hero-summary">Specialized advisory for multilateral development banks and international organizations navigating complex accounting, operational, and financial projects.</p>
        <div className="hero-actions">
          <ArrowButton href="#services">Explore our services</ArrowButton>
          <ArrowButton variant="ghost" onClick={onMeeting}>Schedule a meeting</ArrowButton>
        </div>
      </div>
    </section>
  )
}

function Marquee({ reducedMotion }) {
  const [paused, setPaused] = useState(false)
  const line = marqueeItems.map((item) => <span key={item}>{item}<i aria-hidden="true" /></span>)
  return (
    <div className={`marquee ${paused || reducedMotion ? 'is-paused' : ''}`} aria-label="Areas of expertise">
      <div className="marquee-track">
        <div className="marquee-group">{line}</div>
        <div className="marquee-group" aria-hidden="true">{line}</div>
      </div>
      <button className="marquee-toggle" type="button" disabled={reducedMotion} onClick={() => setPaused((value) => !value)}>
        {reducedMotion ? 'Movement disabled' : paused ? 'Resume moving text' : 'Pause moving text'}
      </button>
    </div>
  )
}

function About() {
  return (
    <section className="about section-pad" id="about" aria-label="About Us">
      <div className="about-visual">
        <h2>Independent expertise for institutions shaping global progress.</h2>
        <p>SJL Accounting Advice Hub is a Virginia-based specialized consultancy serving multilateral development banks and international organizations with senior-level technical and operational expertise.</p>
      </div>
      <div className="about-panels">
        <article>
          <h3>Mission</h3>
          <p className="manifesto-copy"><MotionWords>To help multilateral development banks and international organizations resolve complex accounting issues, strengthen financial processes, and lead high-stakes projects through expert U.S. GAAP and IFRS advisory—advancing transparency, accountability, risk management, and sustainable growth across global markets.</MotionWords></p>
        </article>
        <article>
          <h3>Vision</h3>
          <p className="manifesto-copy"><MotionWords>To become a trusted and recognized partner to institutions shaping international development, setting a higher standard for reliable consulting, consistent reporting, operational excellence, integrity, and strong global financial governance.</MotionWords></p>
        </article>
      </div>
    </section>
  )
}

function Services() {
  const [active, setActive] = useState(0)

  return (
    <section className="services section-pad" id="services" aria-label="Services">
      <div className="section-intro">
        <h2>Technical depth.<br /><em>Strategic perspective.</em></h2>
        <p>Six connected capabilities turn financial complexity into stronger governance, efficient operations, and decisions that stand up to scrutiny.</p>
      </div>
      <div className="service-accordion">
        {services.map((service, index) => {
          const Icon = icons[service.icon]
          const expanded = active === index
          return (
            <article className={`service-panel ${expanded ? 'is-active' : ''}`} data-testid="service" key={service.title}>
              <button type="button" aria-expanded={expanded} aria-controls={`service-description-${index}`} onClick={() => setActive(index)}>
                <Icon aria-hidden="true" weight="light" />
                <span className="service-title">{service.title}</span>
                <span className="service-detail">{service.detail}</span>
                <ArrowRight aria-hidden="true" weight="light" />
              </button>
              <p className="service-description" id={`service-description-${index}`} hidden={!expanded}><span>{service.description}</span></p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="experience" id="experience" aria-label="Experience">
      <div className="experience-image">
        <img src="/assets/experience-advisory.jpg" alt="Senior accounting advisor guiding international finance leaders in a working session" loading="lazy" />
      </div>
      <div className="experience-copy">
        <div className="vertical-rule" aria-hidden="true" />
        <h2>More than two decades supporting <em>international financial institutions.</em></h2>
        <div className="gold-rule" />
        <p>Leadership experience, technical command, and institutional perspective come together to guide complex finance transformations with judgment, discipline, and a global point of view.</p>
        <a className="text-link" href="/?view=services#why-sjl">See what sets SJL apart <ArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function Impact() {
  return (
    <section className="impact section-pad" id="impact" aria-label="Impact">
      <div className="impact-heading">
        <h2>Experience that<br />crosses borders.</h2>
        <div className="gold-rule" />
      </div>
      <div className="metric-grid">
        {impact.map(([value, label], index) => (
          <article className={`metric metric--${index}`} key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function Differentials() {
  const [active, setActive] = useState(0)

  const renderItem = ([title, description], index) => {
    const expanded = active === index
    return (
      <article className={`differential ${expanded ? 'is-active' : ''}`} data-testid="differentiator" key={title}>
        <button type="button" aria-expanded={expanded} aria-controls={`differential-answer-${index}`} onClick={() => setActive(index)}>
          <span className="differential-title">{title}</span><span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>
        <div className="differential-answer" id={`differential-answer-${index}`} hidden={!expanded}><p>{description}</p></div>
      </article>
    )
  }

  return (
    <section className="differentials section-pad" id="why-sjl" aria-label="Why SJL">
      <div className="differentials-heading">
        <h2>Why SJL</h2>
        <p>Independent judgment, international perspective, and hands-on delivery for institutions whose decisions carry global consequences.</p>
      </div>
      <div className="differentials-layout">
        <div className="differential-list">{differentiators.slice(0, 3).map((item, index) => renderItem(item, index))}</div>
        <figure className="differential-image">
          <img src="/assets/why-sjl-independent-judgment.jpg" alt="Senior advisor walking through a modern international institution" loading="lazy" />
        </figure>
        <div className="differential-list">{differentiators.slice(3).map((item, index) => renderItem(item, index + 3))}</div>
      </div>
    </section>
  )
}

function Sectors() {
  return (
    <section className="sectors" id="sectors" aria-label="Sectors">
      <div className="sectors-lead">
        <h2>Institutions where <em>precision matters.</em></h2>
        <span className="oversized-mark" aria-hidden="true">;</span>
      </div>
      <figure className="sectors-image"><img src="/assets/sectors-development-campus.jpg" alt="Contemporary international development campus at blue hour" loading="lazy" /></figure>
      {sectors.map(([icon, title]) => {
        const Icon = icons[icon]
        return (
          <article className="sector-card" data-testid="sector" key={title}>
            <Icon aria-hidden="true" weight="light" />
            <h3>{title}</h3>
          </article>
        )
      })}
      <article className="standards-card">
        <p>Standards and development finance</p>
        <h3>U.S. GAAP <i /> IFRS <i /> Donor-funded operations</h3>
      </article>
    </section>
  )
}

function Trust() {
  return (
    <section className="trust" aria-label="Trust">
      <aside className="trust-rail" aria-hidden="true"><span>Our commitment</span><i /></aside>
      <div className="trust-content section-pad">
        <h2>Relationships built on <em>trust, transparency,</em> and technical excellence.</h2>
        <div className="trust-framework" aria-label="Framework for future verified case studies">
          {['Context', 'Approach', 'Outcome'].map((title) => (
            <div key={title}><h3>{title}</h3><i /></div>
          ))}
        </div>
        <p className="trust-note">This framework is ready for verified institutional case studies and client outcomes as they become available.</p>
      </div>
      <figure className="trust-image"><img src="/assets/trust-listening.jpg" alt="Senior professionals in a focused confidential consultation" loading="lazy" /></figure>
    </section>
  )
}

function FinalCta({ onMeeting }) {
  return (
    <section className="final-cta" aria-labelledby="final-title">
      <div className="final-cta-content">
        <h2 id="final-title">Let’s strengthen what your institution can <em>achieve.</em></h2>
        <div className="gold-rule" />
        <p>Explore how specialized advisory can improve financial transparency, operational efficiency, and the long-term impact of your organization.</p>
        <ArrowButton onClick={onMeeting}>Request a strategic meeting</ArrowButton>
      </div>
    </section>
  )
}

function AudioOverview() {
  return <section className="evidence-page audio-overview" aria-labelledby="audio-title">
    <h2 id="audio-title">Audio overview</h2>
    <p>Listen to a short guide to this site, or read the same information below.</p>
    <audio controls preload="none">
      <source src="/assets/accessibility-summary.m4a" type="audio/mp4" />
      Your browser cannot play this audio. The transcript follows.
    </audio>
    <details>
      <summary>Read the audio transcript</summary>
      <p>SJL Accounting Advice Hub. Explore our services, experience, sectors and accessibility statement. Use the Accessibility options button to enlarge text, increase contrast, add spacing and reduce motion. All navigation and the consultation form can be used with a keyboard.</p>
    </details>
  </section>
}

function AccessibilityStatement() {
  return <article className="evidence-page" aria-labelledby="statement-title">
    <p className="eyebrow">Accessibility</p>
    <h1 id="statement-title">Accessibility statement</h1>
    <p>We aim to make SJL Accounting Advice Hub usable by people with different vision, hearing, motor and cognitive needs. Our technical target is WCAG 2.1 level AA. We have not completed a full conformance audit, so this is a goal rather than a certification.</p>
    <h2>Features available</h2>
    <ul>
      <li>Semantic headings, landmarks, descriptive image text and a link to skip to the main content.</li>
      <li>Keyboard access to navigation, service panels, the meeting dialog and accessibility controls.</li>
      <li>Adjustable text up to 200%, high contrast, extra spacing and reduced motion. Preferences are saved on this device.</li>
      <li>An audio overview with a written transcript.</li>
    </ul>
    <h2>Known limitations</h2>
    <p>The consultation form is a local demonstration and does not send a request. We have not yet tested every view with TalkBack, VoiceOver or NVDA, audited all color pairs or completed tests with three participants.</p>
    <h2>Feedback</h2>
    <p>If you encounter an accessibility barrier, please record the page, device, assistive technology and task that caused it. This local prototype has no monitored contact channel yet.</p>
    <p>Statement reviewed 3 December 2026. Reference: <a href="https://www.w3.org/TR/WCAG21/">WCAG 2.1</a>.</p>
  </article>
}

function ViewIntro({ title, description }) {
  return <div className="evidence-page view-intro"><h1>{title}</h1><p>{description}</p></div>
}

function Footer() {
  return <footer className="footer">
    <Logo />
    <nav aria-label="Footer navigation">
      {navItems.map(([label, id]) => <a key={id} href={`/?view=${id === 'why-sjl' ? 'services' : id === 'impact' ? 'experience' : id}`}>{label}</a>)}
      <a href="/?view=accessibility">Accessibility statement</a>
    </nav>
    <p>International strategic<br />advisory</p>
  </footer>
}

function MeetingDialog({ onClose, returnFocusTo }) {
  const [sent, setSent] = useState(false)
  const closeButton = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    const header = document.querySelector('.site-header')
    const main = document.querySelector('main')
    const footer = document.querySelector('.footer')
    const skipLink = document.querySelector('.skip-link')
    const accessibilityTools = document.querySelector('.accessibility-tools')
    for (const element of [skipLink, header, main, footer, accessibilityTools]) if (element) element.inert = true
    closeButton.current?.focus()
    const handleKeys = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const focusable = [...dialog.current.querySelectorAll('button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.disabled && !element.hidden)
      const first = focusable[0]
      const last = focusable.at(-1)
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeys)
    return () => {
      document.removeEventListener('keydown', handleKeys)
      for (const element of [skipLink, header, main, footer, accessibilityTools]) if (element) element.inert = false
      returnFocusTo.current?.focus()
    }
  }, [onClose, returnFocusTo])

  useEffect(() => {
    if (sent) dialog.current?.querySelector('.dialog-success button')?.focus()
  }, [sent])

  return (
    <div className="dialog-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="meeting-dialog" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" aria-label="Close dialog" onClick={onClose} ref={closeButton}><X aria-hidden="true" /></button>
        <h2 id="dialog-title">Strategic meeting</h2>
        {!sent ? (
          <form onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
            <p>Share the essentials to prepare your request. This private prototype does not send information to a server.</p>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Business email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Organization<input name="organization" autoComplete="organization" /></label>
            <button className="dialog-submit" type="submit">Prepare request <PaperPlaneTilt aria-hidden="true" /></button>
          </form>
        ) : (
          <div className="dialog-success" role="status">
            <CheckCircle weight="light" aria-hidden="true" />
            <h3>Request prepared</h3>
            <p>No data was transmitted. A production version would connect this step to SJL’s selected contact channel.</p>
            <button type="button" onClick={onClose}>Close</button>
          </div>
        )}
      </section>
    </div>
  )
}

export default function App() {
  const requestedView = new URLSearchParams(window.location.search).get('view') || 'home'
  const view = ['home', 'about', 'services', 'experience', 'sectors', 'accessibility'].includes(requestedView) ? requestedView : 'home'
  const [meetingOpen, setMeetingOpen] = useState(false)
  const [accessibility, setAccessibility] = useState(readAccessibilitySettings)
  const root = useRef(null)
  const meetingOpener = useRef(null)

  useEffect(() => {
    const html = document.documentElement
    html.dataset.a11yText = String(accessibility.textSize)
    html.dataset.a11yContrast = accessibility.highContrast ? 'high' : 'normal'
    html.dataset.a11ySpacing = accessibility.extraSpacing ? 'on' : 'off'
    html.dataset.a11yMotion = accessibility.reducedMotion ? 'off' : 'on'
    try { localStorage.setItem(accessibilityKey, JSON.stringify(accessibility)) } catch { /* Private browsing can disable storage. */ }
    return () => {
      delete html.dataset.a11yText
      delete html.dataset.a11yContrast
      delete html.dataset.a11ySpacing
      delete html.dataset.a11yMotion
    }
  }, [accessibility])

  useGSAP(() => {
    if (view !== 'home' || navigator.userAgent.includes('jsdom') || accessibility.reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const media = gsap.matchMedia()
    media.add('(min-width: 981px)', () => {
      ScrollTrigger.create({
        trigger: '.about',
        start: 'top top',
        endTrigger: '.about-panels',
        end: 'bottom 70%',
        pin: '.about-visual',
        pinSpacing: false,
      })
    })

    gsap.from('.metric', {
      yPercent: 18,
      opacity: 0,
      stagger: 0.07,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.metric-grid', start: 'top 76%', once: true },
    })

    return () => media.revert()
  }, { scope: root, dependencies: [accessibility.reducedMotion], revertOnUpdate: true })

  const openMeeting = () => {
    meetingOpener.current = document.activeElement
    setMeetingOpen(true)
  }
  const closeMeeting = () => setMeetingOpen(false)

  return (
    <div ref={root} className={view === 'home' ? undefined : 'interior-view'}>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header onMeeting={openMeeting} />
      <main id="main-content" tabIndex="-1">
        {view === 'home' && <>
          <Hero onMeeting={openMeeting} />
          <Marquee reducedMotion={accessibility.reducedMotion} />
          <About />
          <Services />
          <Experience />
          <Impact />
          <Differentials />
          <Sectors />
          <Trust />
          <AudioOverview />
          <FinalCta onMeeting={openMeeting} />
        </>}
        {view === 'about' && <><ViewIntro title="About SJL" description="Independent expertise for institutions shaping global progress." /><About /><Trust /></>}
        {view === 'services' && <><ViewIntro title="Our services" description="Specialized support for accounting, operations and financial transformation." /><Services /><Differentials /></>}
        {view === 'experience' && <><ViewIntro title="Experience and impact" description="International accounting and institutional advisory." /><Experience /><Impact /></>}
        {view === 'sectors' && <><ViewIntro title="Sectors we serve" description="Advisory for organizations working across borders." /><Sectors /><AudioOverview /><FinalCta onMeeting={openMeeting} /></>}
        {view === 'accessibility' && <AccessibilityStatement />}
      </main>
      <Footer />
      <AccessibilityMenu settings={accessibility} onChange={setAccessibility} />
      {meetingOpen && <MeetingDialog onClose={closeMeeting} returnFocusTo={meetingOpener} />}
    </div>
  )
}
