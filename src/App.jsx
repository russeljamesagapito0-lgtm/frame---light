import { useState, useEffect, useRef } from 'react'

// ─── PALETTES ────────────────────────────────────────────────────────────────
const LIGHT = {
  bg: '#F5F2EE',
  bgAlt: '#EDEAE4',
  surface: '#FFFFFF',
  charcoal: '#0E0E0E',
  mid: '#4A4A4A',
  light: '#8A8A8A',
  rule: '#D8D4CE',
  gold: '#C9A84C',
  goldLight: '#E0C070',
  white: '#FFFFFF',
  navBg: 'rgba(245,242,238,0.96)',
  heroLeft: '#0E0E0E',
  heroLeftText: '#F0EDE8',
}

const DARK = {
  bg: '#0E0E0E',
  bgAlt: '#141414',
  surface: '#1A1A1A',
  charcoal: '#F0EDE8',
  mid: '#808080',
  light: '#505050',
  rule: '#2A2A2A',
  gold: '#C9A84C',
  goldLight: '#E0C070',
  white: '#F0EDE8',
  navBg: 'rgba(14,14,14,0.96)',
  heroLeft: '#050505',
  heroLeftText: '#F0EDE8',
}

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useWindowWidth() {
  const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return width
}

function useScrollReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.1 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

// ─── REVEAL ──────────────────────────────────────────────────────────────────
function Reveal({ children, delay = 0, direction = 'up', style = {} }) {
  const [ref, visible] = useScrollReveal()
  const getTransform = () => {
    if (visible) return 'translate(0,0)'
    if (direction === 'up') return 'translateY(40px)'
    if (direction === 'down') return 'translateY(-40px)'
    if (direction === 'left') return 'translateX(40px)'
    if (direction === 'right') return 'translateX(-40px)'
    return 'translateY(40px)'
  }
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: getTransform(),
      transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  )
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ C, dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const width = useWindowWidth()
  const isMobile = width < 768

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links = ['Work', 'Services', 'About', 'Contact']

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      background: scrolled ? C.navBg : 'transparent',
      borderBottom: `1px solid ${C.gold}`,
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      transition: 'background 0.4s, backdrop-filter 0.4s',
      padding: isMobile ? '0 20px' : '0 52px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none', lineHeight: 1 }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, color: dark || !scrolled ? '#F0EDE8' : C.charcoal, letterSpacing: '-0.02em', transition: 'color 0.3s' }}>
            F&amp;L
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase', color: dark || !scrolled ? 'rgba(240,237,232,0.5)' : C.light, marginTop: 2, transition: 'color 0.3s' }}>
            FRAME &amp; LIGHT
          </div>
        </a>

        {/* Desktop nav */}
        {!isMobile && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{
                fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: 13,
                letterSpacing: '0.1em', textTransform: 'uppercase',
                color: scrolled ? C.mid : 'rgba(240,237,232,0.6)',
                textDecoration: 'none', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = C.gold}
                onMouseLeave={e => e.target.style.color = scrolled ? C.mid : 'rgba(240,237,232,0.6)'}
              >{l}</a>
            ))}
            <button onClick={() => setDark(d => !d)} style={{
              background: 'none', border: `1px solid ${scrolled ? C.rule : 'rgba(255,255,255,0.15)'}`,
              borderRadius: '50%', width: 34, height: 34, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: scrolled ? C.mid : 'rgba(240,237,232,0.6)', transition: 'border-color 0.2s',
            }}>
              {dark ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="5"/>
                  <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                  <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </button>
          </div>
        )}

        {/* Mobile hamburger */}
        {isMobile && (
          <button onClick={() => setMenuOpen(m => !m)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: scrolled ? C.charcoal : '#F0EDE8' }}>
            {menuOpen
              ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            }
          </button>
        )}
      </div>

      {isMobile && menuOpen && (
        <div style={{ background: C.navBg, backdropFilter: 'blur(14px)', padding: '12px 0 20px', borderTop: `1px solid ${C.rule}` }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{
              display: 'block', fontFamily: "'DM Sans', sans-serif", fontSize: 13,
              letterSpacing: '0.12em', textTransform: 'uppercase', color: C.mid,
              textDecoration: 'none', padding: '10px 20px',
            }}>{l}</a>
          ))}
          <button onClick={() => { setDark(d => !d); setMenuOpen(false) }} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: C.mid,
            letterSpacing: '0.1em', padding: '10px 20px', display: 'block',
          }}>
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      )}
    </nav>
  )
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  const width = useWindowWidth()
  const isMobile = width < 768

  return (
    <section style={{
      background: '#0E0E0E', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: isMobile ? '80px 24px 60px' : '80px 52px 60px',
      overflow: 'hidden',
    }}>
      <div style={{ animation: 'fadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.1s both' }}>
        <div style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: isMobile ? '7vw' : '6.5vw',
          color: '#FFFFFF', lineHeight: 1.1, letterSpacing: '-0.02em',
        }}>
          WE CAPTURE
        </div>
        <div style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 800,
          fontSize: isMobile ? '10.5vw' : '10vw',
          color: '#FFFFFF', lineHeight: 1.1, letterSpacing: '-0.03em',
        }}>
          MOMENTS
        </div>
        <div style={{ marginTop: 32 }}>
          <div style={{ width: 80, height: 1, background: '#C9A84C', marginBottom: 18 }} />
          <p style={{
            fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
            fontSize: isMobile ? 11 : 13, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', margin: 0,
          }}>
            Portrait · Events · Commercial — Manila
          </p>
        </div>
      </div>
    </section>
  )
}

// ─── MARQUEE ─────────────────────────────────────────────────────────────────
function Marquee({ C }) {
  const text = 'Portrait · Weddings · Commercial · Events · Fashion · '
  return (
    <div style={{
      background: C.charcoal, overflow: 'hidden',
      borderTop: `1px solid ${C.rule}`, borderBottom: `1px solid ${C.rule}`,
      padding: '12px 0',
    }}>
      <div style={{ display: 'flex', whiteSpace: 'nowrap' }}>
        <div style={{ animation: 'marquee 24s linear infinite', display: 'inline-block' }}>
          {[...Array(4)].map((_, i) => (
            <span key={i} style={{
              fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontStyle: 'italic',
              fontSize: 13, letterSpacing: '0.14em', color: C.gold, marginRight: 0,
            }}>{text}{text}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── SERVICES ────────────────────────────────────────────────────────────────
const SERVICES = [
  { num: '01', name: 'Portrait', desc: 'Individuals, couples, families — real moments, real light.' },
  { num: '02', name: 'Events', desc: 'Weddings, corporate launches, intimate gatherings.' },
  { num: '03', name: 'Commercial', desc: 'Product, brand, and editorial photography for campaigns.' },
]

function Services({ C }) {
  const width = useWindowWidth()
  const isMobile = width < 768
  const isTablet = width < 1024
  const [wordIdx, setWordIdx] = useState(0)
  const [fadeIn, setFadeIn] = useState(true)
  const words = ['Portrait', 'Events', 'Commercial']

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false)
      setTimeout(() => {
        setWordIdx(i => (i + 1) % words.length)
        setFadeIn(true)
      }, 500)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="services" style={{ background: C.bg, padding: isMobile ? '72px 24px' : '100px 52px' }}>
      <div style={{ display: 'flex', flexDirection: isMobile || isTablet ? 'column' : 'row', gap: isMobile ? 60 : 0 }}>
        {/* Left column */}
        <div style={{ flex: '0 0 40%' }}>
          <Reveal direction="up">
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: C.gold, marginBottom: 48 }}>
              What We Do
            </div>
          </Reveal>
          {SERVICES.map((s, i) => (
            <Reveal key={s.num} direction="up" delay={i * 0.1}>
              <div style={{ paddingBottom: 36, marginBottom: 36, borderBottom: i < SERVICES.length - 1 ? `1px solid ${C.rule}` : 'none' }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '2.8rem', color: C.gold, lineHeight: 1, marginBottom: 8 }}>
                  {s.num}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: 18, color: C.charcoal, marginBottom: 6 }}>
                  {s.name}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 13, color: C.light, lineHeight: 1.7 }}>
                  {s.desc}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Right column — decorative cycling word */}
        {!isMobile && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', minWidth: 0 }}>
            <div style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: 'clamp(3rem, 7vw, 9vw)',
              color: C.gold, opacity: fadeIn ? 0.12 : 0,
              transition: 'opacity 0.5s ease',
              userSelect: 'none', pointerEvents: 'none',
              letterSpacing: '-0.03em', lineHeight: 1,
              whiteSpace: 'nowrap', overflow: 'hidden',
              maxWidth: '100%',
            }}>
              {words[wordIdx]}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

// ─── GALLERY ─────────────────────────────────────────────────────────────────
const TILES = [
  { w: 200, h: 420, grad: 'linear-gradient(160deg,#1a1a2e,#16213e)', label: 'Wedding', portrait: true },
  { w: 380, h: 320, grad: 'linear-gradient(135deg,#0f3460,#533483)', label: 'Portrait', portrait: false },
  { w: 200, h: 420, grad: 'linear-gradient(160deg,#1a1a1a,#2d2d2d)', label: 'Product', portrait: true },
  { w: 380, h: 320, grad: 'linear-gradient(135deg,#0d0d0d,#1a1a0d)', label: 'Event', portrait: false },
  { w: 200, h: 420, grad: 'linear-gradient(160deg,#1a0a0a,#2d1515)', label: 'Fashion', portrait: true },
  { w: 380, h: 320, grad: 'linear-gradient(135deg,#0a1a0a,#152d15)', label: 'Architecture', portrait: false },
  { w: 200, h: 420, grad: 'linear-gradient(160deg,#1a1a2e,#0d0d1a)', label: 'Corporate', portrait: true },
  { w: 380, h: 320, grad: 'linear-gradient(135deg,#2d1a0a,#1a0d05)', label: 'Street', portrait: false },
]

function GalleryTile({ tile, C }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: tile.w ? `0 0 ${tile.w}px` : undefined,
        width: tile.w ? tile.w : '100%',
        height: tile.h,
        background: tile.grad, position: 'relative', cursor: 'pointer',
        transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        transform: hovered ? 'scale(0.98)' : 'scale(1)',
        overflow: 'hidden',
      }}
    >
      {/* Gold hover overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'rgba(201,168,76,0.15)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
      }} />
      {/* Label */}
      <div style={{
        position: 'absolute', bottom: 18, left: 18,
        fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
        fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
        color: C.gold,
      }}>
        {tile.label}
      </div>
    </div>
  )
}

function Gallery({ C }) {
  const width = useWindowWidth()
  const isMobile = width < 768

  return (
    <section id="work" style={{ background: C.bgAlt, padding: isMobile ? '60px 0' : '100px 0' }}>
      <div style={{ padding: isMobile ? '0 24px 32px' : '0 52px 52px' }}>
        <Reveal direction="up">
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: C.gold, marginBottom: 14 }}>
            Portfolio
          </div>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: isMobile ? '2rem' : 'clamp(2rem,4vw,3.5rem)', color: C.charcoal, margin: 0, lineHeight: 1 }}>
            Selected Work
          </h2>
        </Reveal>
      </div>

      {isMobile ? (
        // 2-column grid on mobile
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr',
          gap: 4, padding: '0 24px',
        }}>
          {TILES.map((tile, i) => (
            <GalleryTile key={i} tile={{ ...tile, h: 180, w: undefined }} C={C} />
          ))}
        </div>
      ) : (
        // Horizontal scroll on desktop
        <div style={{
          display: 'flex', flexDirection: 'row', gap: 4,
          overflowX: 'auto', padding: '0 52px 24px',
          scrollbarWidth: 'none', msOverflowStyle: 'none', alignItems: 'flex-end',
        }}>
          {TILES.map((tile, i) => (
            <GalleryTile key={i} tile={tile} C={C} />
          ))}
        </div>
      )}
    </section>
  )
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function About({ C }) {
  const width = useWindowWidth()
  const isMobile = width < 768

  return (
    <section id="about" style={{ background: C.bg, padding: isMobile ? '80px 24px' : '120px 52px' }}>
      <Reveal direction="up">
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: C.gold, marginBottom: 40, textAlign: 'left' }}>
          The Studio
        </div>
      </Reveal>
      <Reveal direction="up" delay={0.1}>
        <p style={{
          fontFamily: "'Syne', sans-serif", fontWeight: 400,
          fontSize: isMobile ? '1.1rem' : '1.35rem',
          color: C.charcoal, lineHeight: 1.9,
          width: '100%', margin: '0 0 72px',
          textAlign: 'left',
        }}>
          Frame &amp; Light Studio started in 2016 from a two-bedroom apartment in Makati, with one camera body and a conviction that documentary-style photography deserved a permanent home in Manila's commercial scene. We've since worked across the Philippines — from Ilocos to Davao — shooting portraits that tell the truth, weddings that feel like films, and product campaigns that actually move product. We don't believe in over-editing or manufactured light. We believe in finding the shot that was already there.
        </p>
      </Reveal>

      {/* Stats */}
      <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 36 : 80 }}>
        {[['320+', 'Projects Completed'], ['8 Years', 'In the Industry'], ['4 Awards', 'International Recognition']].map(([num, label], i) => (
          <div key={label} style={{ flex: '0 0 auto' }}>
            <Reveal direction="up" delay={i * 0.12}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '2.5rem', color: C.gold, lineHeight: 1, marginBottom: 8 }}>
                {num}
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: C.light }}>
                {label}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const QUOTES = [
  { text: 'Working with Frame & Light was the single best decision we made for our wedding. Every image feels like a still from a film we never knew we were in.', name: 'Isabel & Marcus Reyes', role: 'Wedding Client, Tagaytay' },
  { text: 'Our campaign shoot exceeded every brief we gave them. The team has an instinct for narrative that most commercial photographers simply don\'t have.', name: 'Carla Domingo', role: 'Head of Brand, Ilustrado Coffee' },
  { text: 'They photographed our annual gala three years running. The consistency and the quality of their candid work is unmatched in Manila.', name: 'Jonathan Sy', role: 'CEO, Archipelago Foundation' },
]

function Testimonials() {
  const width = useWindowWidth()
  const isMobile = width < 768

  return (
    <section style={{ background: '#111111', padding: isMobile ? '80px 24px' : '120px 52px' }}>
      <Reveal direction="up">
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 10, letterSpacing: '0.28em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 64 }}>
          Kind Words
        </div>
      </Reveal>
      {QUOTES.map((q, i) => (
        <Reveal key={i} direction="up" delay={i * 0.1}>
          <div style={{ marginBottom: i < QUOTES.length - 1 ? 72 : 0 }}>
            <div style={{ width: 50, height: 1, background: '#C9A84C', marginBottom: 28 }} />
            <p style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 400, fontStyle: 'italic',
              fontSize: isMobile ? '1.2rem' : '1.65rem', color: '#F0EDE8',
              lineHeight: 1.75, margin: '0 0 24px', width: '100%',
            }}>
              "{q.text}"
            </p>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: 12, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#C9A84C', marginBottom: 4 }}>
              {q.name}
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 12, color: 'rgba(240,237,232,0.4)', letterSpacing: '0.06em' }}>
              {q.role}
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  )
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact({ C }) {
  const width = useWindowWidth()
  const isMobile = width < 768
  const isTablet = width < 1024
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })
  const [sent, setSent] = useState(false)

  const inputStyle = {
    background: 'transparent', border: 'none',
    borderBottom: `1px solid ${C.rule}`, outline: 'none',
    width: '100%', padding: '12px 0', marginBottom: 28,
    fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
    fontSize: 15, color: C.charcoal, display: 'block',
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', service: '', message: '' })
  }

  return (
    <section id="contact" style={{ background: C.bgAlt, padding: isMobile ? '80px 24px' : '120px 52px' }}>
      <div style={{ display: 'flex', flexDirection: isMobile || isTablet ? 'column' : 'row', gap: isMobile ? 60 : 80 }}>
        {/* Left */}
        <div style={{ flex: '0 0 45%' }}>
          <Reveal direction="up">
            <h2 style={{
              fontFamily: "'Syne', sans-serif", fontWeight: 800,
              fontSize: isMobile ? '2rem' : 'clamp(1.8rem,3vw,3rem)',
              color: C.charcoal, lineHeight: 1.15, margin: '0 0 32px',
            }}>
              Let's make something together.
            </h2>
            <a href="mailto:hello@frameandlight.ph" style={{
              fontFamily: "'DM Sans', sans-serif", fontWeight: 300,
              fontSize: 15, color: C.gold, textDecoration: 'underline',
              display: 'block', marginBottom: 36,
            }}>
              hello@frameandlight.ph
            </a>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['+63 917 123 4567', 'hello@frameandlight.ph', 'Makati City, Metro Manila, PH'].map(line => (
                <div key={line} style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 13, color: C.light, letterSpacing: '0.02em' }}>
                  {line}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right — form */}
        <div style={{ flex: 1 }}>
          <Reveal direction="up" delay={0.15}>
            <form onSubmit={handleSubmit}>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.light, display: 'block', marginBottom: 4 }}>Name</label>
              <input type="text" placeholder="Your name" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                style={{ ...inputStyle, fontStyle: form.name ? 'normal' : 'italic' }} />

              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.light, display: 'block', marginBottom: 4 }}>Email</label>
              <input type="email" placeholder="your@email.com" value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                style={{ ...inputStyle, fontStyle: form.email ? 'normal' : 'italic' }} />

              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.light, display: 'block', marginBottom: 4 }}>Service</label>
              <select value={form.service}
                onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                style={{ ...inputStyle, fontStyle: form.service ? 'normal' : 'italic', cursor: 'pointer' }}>
                <option value="" disabled>Select a service</option>
                {['Portrait', 'Events', 'Commercial', 'Other'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>

              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: C.light, display: 'block', marginBottom: 4 }}>Message</label>
              <textarea placeholder="Tell us about your project..." value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', fontStyle: form.message ? 'normal' : 'italic' }} />

              <button type="submit" style={{
                background: sent ? '#4A7A4A' : C.gold,
                color: '#0E0E0E', border: 'none', cursor: 'pointer',
                padding: '15px 44px', marginTop: 8,
                fontFamily: "'DM Sans', sans-serif", fontWeight: 500,
                fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase',
                transition: 'background 0.25s',
              }}
                onMouseEnter={e => { if (!sent) e.target.style.background = '#E0C070' }}
                onMouseLeave={e => { if (!sent) e.target.style.background = C.gold }}
              >
                {sent ? 'Message Sent ✓' : 'Send Inquiry'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ C }) {
  const width = useWindowWidth()
  const isMobile = width < 768

  return (
    <footer style={{ background: C.bg, borderTop: `1px solid ${C.gold}` }}>
      <div style={{
        display: 'flex', flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center',
        padding: isMobile ? '28px 24px' : '28px 52px', gap: 16,
      }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 15, color: C.charcoal, letterSpacing: '-0.01em' }}>
          Frame &amp; Light Studio
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: 12, color: C.light, letterSpacing: '0.06em' }}>
          Instagram &nbsp;·&nbsp; hello@frameandlight.ph &nbsp;·&nbsp; © 2025
        </div>
      </div>
    </footer>
  )
}

// ─── GRAIN OVERLAY ────────────────────────────────────────────────────────────
function GrainOverlay() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      pointerEvents: 'none', userSelect: 'none', opacity: 0.04,
    }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)"/>
      </svg>
    </div>
  )
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const s = localStorage.getItem('framelight-dark')
      return s ? JSON.parse(s) : true
    }
    return true
  })

  useEffect(() => {
    localStorage.setItem('framelight-dark', JSON.stringify(dark))
  }, [dark])

  const C = dark ? DARK : LIGHT

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;800&family=DM+Sans:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; margin: 0; padding: 0; overflow-x: hidden; }
        html { scroll-behavior: smooth; }
        body { background: ${C.bg}; transition: background 0.4s; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        @keyframes cycleWord {
          0%,100% { opacity: 0.12; }
          50%     { opacity: 0.05; }
        }

        ::-webkit-scrollbar { display: none; }

        input::placeholder, textarea::placeholder {
          font-family: 'DM Sans', sans-serif;
          font-style: italic;
          color: ${C.light};
          font-weight: 300;
        }
        select { appearance: none; }
        textarea { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <GrainOverlay />

      <div style={{ background: C.bg, color: C.charcoal, minHeight: '100vh', width: '100%', overflowX: 'hidden', transition: 'background 0.4s, color 0.4s' }}>
        <Navbar C={C} dark={dark} setDark={setDark} />
        <Hero />
        <Marquee C={C} />
        <Services C={C} />
        <Gallery C={C} />
        <About C={C} />
        <Testimonials />
        <Contact C={C} />
        <Footer C={C} />
      </div>
    </>
  )
}