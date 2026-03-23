'use client'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState, useCallback } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

// ─── Typewriter Hook ────────────────────────────────────────────────────────
const PHRASES = [
  'R&D Intern @ MIT-WPU Institute of AI',
  'Machine Learning Enthusiast',
  'Building AI-powered solutions',
  'CS Student · Pune, India',
]

function useTypewriter() {
  const [display, setDisplay] = useState('')
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [typing, setTyping] = useState(true)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    const phrase = PHRASES[phraseIdx]
    let timeout: ReturnType<typeof setTimeout>
    if (typing) {
      if (charIdx < phrase.length) {
        timeout = setTimeout(() => setCharIdx((c) => c + 1), 55)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx((c) => c - 1), 28)
      } else {
        setTyping(true)
        setPhraseIdx((i) => (i + 1) % PHRASES.length)
      }
    }
    setDisplay(phrase.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, typing, phraseIdx])

  return display
}

// ─── Stat Counter Hook ───────────────────────────────────────────────────────
function useCountUp(target: number, triggered: boolean, duration = 1200) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!triggered) return
    let start = 0
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [triggered, target, duration])
  return count
}

// ─── Intersection Observer Hook ─────────────────────────────────────────────
function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── Scroll Reveal Component ─────────────────────────────────────────────────
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, inView } = useInView(0.1)
  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ─── Glass Card ──────────────────────────────────────────────────────────────
function GlassCard({ children, className = '', hover = false, style = {} }: {
  children: React.ReactNode; className?: string; hover?: boolean; style?: React.CSSProperties
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={className}
      onMouseEnter={() => hover && setHovered(true)}
      onMouseLeave={() => hover && setHovered(false)}
      style={{
        background: 'rgba(255,255,255,0.06)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: `1px solid ${hovered ? 'rgba(167,139,250,0.5)' : 'rgba(255,255,255,0.12)'}`,
        borderRadius: '20px',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: hovered ? '0 20px 60px rgba(124,58,237,0.25)' : '0 4px 24px rgba(0,0,0,0.3)',
        ...style,
      }}
    >
      {children}
    </div>
  )
}

// ─── Projects Data ────────────────────────────────────────────────────────────
const PROJECTS = [
  { emoji: '🍳', title: 'Culinary Bot', desc: 'AI recipe generator from fridge items', tags: ['Next.js', 'Tailwind'] },
  { emoji: '💪', title: 'AI Workout Generator', desc: 'Personalized plans via Gemini API', tags: ['HTML5', 'Gemini'] },
  { emoji: '🏥', title: 'Disease Risk Predictor', desc: 'ML-based health risk tool', tags: ['Python', 'Gemini'] },
  { emoji: '😊', title: 'Monthly Mood Tracker', desc: 'Emotion wellness dashboard', tags: ['JS', 'HTML5', 'Netlify'] },
  { emoji: '⚖️', title: 'BMI Calculator + Gemini', desc: 'Smart health analysis', tags: ['Flask', 'Gemini API'] },
  { emoji: '✊', title: 'Rock Paper Scissors', desc: 'Interactive browser game', tags: ['Flask', 'CSS', 'JS'] },
]

const ROW1_SKILLS = ['Python', 'Machine Learning', 'Data Science', 'Gemini API', 'Flask', 'Next.js', 'JavaScript', 'Tailwind CSS', 'GitHub', 'MySQL', 'C++', 'Java', 'OpenAI Gym', 'IoT']
const ROW2_SKILLS = ['Next.js', 'Tailwind CSS', 'Java', 'C++', 'MySQL', 'GitHub', 'Gemini API', 'Netlify', 'OpenAI Gym', 'HTML/CSS', 'Flask', 'Data Science', 'Python', 'ML']

const SKILL_ICONS: Record<string, string> = {
  'Python': '🐍', 'Machine Learning': '🤖', 'Data Science': '📊', 'Gemini API': '✨',
  'Flask': '🌶️', 'Next.js': '▲', 'JavaScript': '🟨', 'Tailwind CSS': '🎨',
  'GitHub': '🐙', 'MySQL': '🗄️', 'C++': '⚡', 'Java': '☕', 'OpenAI Gym': '🏋️',
  'IoT': '📡', 'HTML/CSS': '🌐', 'Netlify': '🚀', 'ML': '🤖',
}

// ─── Contact Form ─────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <GlassCard style={{ padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✨</div>
        <p style={{ color: '#a78bfa', fontWeight: 600, fontSize: '1.2rem' }}>Message sent! Talk soon 🚀</p>
      </GlassCard>
    )
  }

  return (
    <GlassCard style={{ padding: '2rem' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          required placeholder="Your Name"
          value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
          style={inputStyle}
        />
        <input
          required type="email" placeholder="Your Email"
          value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
          style={inputStyle}
        />
        <textarea
          required rows={4} placeholder="Your Message"
          value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
        />
        <button type="submit" style={gradBtnStyle}>
          Send Message ✦
        </button>
      </form>
    </GlassCard>
  )
}

const inputStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: '12px',
  padding: '0.85rem 1rem',
  color: 'white',
  fontSize: '0.95rem',
  outline: 'none',
  fontFamily: 'inherit',
  width: '100%',
  boxSizing: 'border-box',
}

const gradBtnStyle: React.CSSProperties = {
  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
  border: 'none',
  borderRadius: '12px',
  padding: '0.9rem 2rem',
  color: 'white',
  fontWeight: 700,
  fontSize: '1rem',
  cursor: 'pointer',
  fontFamily: 'inherit',
  boxShadow: '0 0 30px rgba(124,58,237,0.4)',
  animation: 'pulse-glow 2s ease-in-out infinite',
}

// ─── Main Portfolio ───────────────────────────────────────────────────────────
function Portfolio() {
  const typewriter = useTypewriter()
  const [navScrolled, setNavScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: -200, y: -200 })
  const { ref: aboutRef, inView: aboutInView } = useInView()
  const { ref: statsRef, inView: statsInView } = useInView()
  const projectsRef = useRef<HTMLDivElement>(null)
  const [isPaused, setIsPaused] = useState(false)

  const count1 = useCountUp(7, statsInView)
  const count2 = useCountUp(1, statsInView)
  const count3 = useCountUp(5, statsInView)

  // Cursor glow
  useEffect(() => {
    const move = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  // Navbar scroll
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: '#0a0a0f', color: 'white', minHeight: '100vh', overflowX: 'hidden', position: 'relative' }}>

      {/* Cursor glow */}
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: 9999,
        left: cursor.x - 200, top: cursor.y - 200,
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        transition: 'left 0.05s, top 0.05s',
      }} />

      {/* Background blobs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0.8rem 2rem',
        background: navScrolled ? 'rgba(10,10,15,0.85)' : 'transparent',
        backdropFilter: navScrolled ? 'blur(20px)' : 'none',
        borderBottom: navScrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
        transition: 'all 0.3s ease',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ fontWeight: 800, fontSize: '1.5rem', background: 'linear-gradient(135deg,#a78bfa,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', cursor: 'pointer' }} onClick={() => scrollTo('hero')}>
          GY
        </div>
        {/* Desktop nav */}
        <div className="nav-desktop" style={{ display: 'flex', gap: '0.5rem' }}>
          {['about','projects','skills','experience','contact'].map(s => (
            <button key={s} onClick={() => scrollTo(s)} style={navPillStyle}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        {/* Hamburger */}
        <button className="nav-hamburger" onClick={() => setMobileOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}>
          {[0,1,2].map(i => <span key={i} style={{ display: 'block', width: 24, height: 2, background: 'white', borderRadius: 2, transition: 'all 0.3s' }} />)}
        </button>
        {/* Mobile menu */}
        {mobileOpen && (
          <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {['about','projects','skills','experience','contact'].map(s => (
              <button key={s} onClick={() => scrollTo(s)} style={{ ...navPillStyle, width: '100%', textAlign: 'center' }}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section id="hero" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '7rem 1.5rem 4rem', position: 'relative', zIndex: 1 }}>
        <Reveal>
          <span style={{ display: 'inline-block', background: 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '100px', padding: '0.4rem 1.2rem', fontSize: '0.85rem', color: '#a78bfa', marginBottom: '1.5rem', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            ✦ AI & Data Science
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="shimmer-name" style={{ fontSize: 'clamp(2.8rem,7vw,5.5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Gargi Yekhande
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <div style={{ fontSize: 'clamp(1rem,3vw,1.35rem)', color: 'rgba(255,255,255,0.75)', marginBottom: '1.5rem', minHeight: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}>
            <span>{typewriter}</span>
            <span style={{ animation: 'blink 1s step-end infinite', color: '#a78bfa' }}>|</span>
          </div>
        </Reveal>
        <Reveal delay={300}>
          <p style={{ maxWidth: 540, color: 'rgba(255,255,255,0.6)', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '2.5rem' }}>
            CS student at MIT-WPU, R&D Intern at MIT-WPU Institute of AI, passionate about ML, data, and building things that matter.
          </p>
        </Reveal>
        <Reveal delay={400}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3.5rem' }}>
            <button onClick={() => scrollTo('projects')} style={gradBtnStyle}>
              View My Work ✦
            </button>
            <button onClick={() => scrollTo('contact')} style={glassOutlineBtn}>
              Say Hello →
            </button>
          </div>
        </Reveal>
        {/* Skills ticker */}
        <div style={{ width: '100%', overflow: 'hidden', position: 'relative' }}>
          <div style={{ display: 'flex', animation: 'marquee-left 30s linear infinite', width: 'max-content', gap: '1.5rem', padding: '0.5rem 0' }}>
            {[...ROW1_SKILLS, ...ROW1_SKILLS].map((s, i) => (
              <span key={i} style={skillChipStyle}>{SKILL_ICONS[s] || '•'} {s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" ref={aboutRef} style={sectionStyle}>
        <div style={containerStyle}>
          <Reveal>
            <SectionLabel>About Me</SectionLabel>
            <SectionTitle>The Person Behind the Code</SectionTitle>
          </Reveal>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem', alignItems: 'center', marginTop: '3rem' }}>
            {/* Avatar */}
            <Reveal>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'relative', width: 200, height: 200 }}>
                  <div style={{ position: 'absolute', inset: -4, borderRadius: '50%', background: 'linear-gradient(135deg,#7c3aed,#06b6d4,#ec4899)', animation: 'spin 4s linear infinite' }} />
                  <div style={{ position: 'absolute', inset: 2, borderRadius: '50%', background: '#0a0a0f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '3.5rem', fontWeight: 800, background: 'linear-gradient(135deg,#a78bfa,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>GY</span>
                  </div>
                </div>
              </div>
            </Reveal>
            {/* Bio */}
            <Reveal delay={200}>
              <p style={{ color: 'rgba(255,255,255,0.72)', lineHeight: 1.85, fontSize: '1.02rem', marginBottom: '2rem' }}>
                I am a Computer Science student at MIT World Peace University specializing in AI and Data Science. Currently interning as an R&D researcher at the MIT-WPU Institute of Artificial Intelligence. I love building intelligent apps using Python, ML, and the Gemini API — and I am always looking for the next big problem to solve.
              </p>
              {/* Stat cards */}
              <div ref={statsRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem' }}>
                {[
                  { num: count1 + '+', label: 'Projects', color: '#a78bfa' },
                  { num: 'R&D', label: 'Intern', color: '#06b6d4' },
                  { num: 'AI', label: 'Specialist', color: '#ec4899' },
                ].map(({ num, label, color }, i) => (
                  <GlassCard key={i} hover style={{ padding: '1.2rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color }}>{num}</div>
                    <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', marginTop: 4 }}>{label}</div>
                  </GlassCard>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={sectionStyle}>
        <div style={containerStyle}>
          <Reveal>
            <SectionLabel>Projects</SectionLabel>
            <SectionTitle>Things I've Built</SectionTitle>
          </Reveal>
        </div>
        <div style={{ marginTop: '2.5rem', overflow: 'hidden', position: 'relative' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div style={{
            display: 'flex',
            gap: '1.5rem',
            padding: '1rem 2rem',
            width: 'max-content',
            animation: `marquee-left ${isPaused ? 'paused' : '35s linear infinite'}`,
            animationPlayState: isPaused ? 'paused' : 'running',
          }}>
            {[...PROJECTS, ...PROJECTS].map((p, i) => (
              <a key={i} href="https://github.com/agargi007" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                <GlassCard hover style={{ width: 280, padding: '1.5rem', animation: `float ${2 + (i % 3) * 0.7}s ease-in-out infinite`, flexShrink: 0 }}>
                  <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{p.emoji}</div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'white', marginBottom: '0.5rem' }}>{p.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '1rem' }}>{p.desc}</p>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                    {p.tags.map(t => (
                      <span key={t} style={tagStyle}>{t}</span>
                    ))}
                  </div>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={sectionStyle}>
        <div style={containerStyle}>
          <Reveal>
            <SectionLabel>Skills</SectionLabel>
            <SectionTitle>My Tech Arsenal</SectionTitle>
          </Reveal>
        </div>
        <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflow: 'hidden' }}>
          {/* Row 1 — left */}
          <div style={{ display: 'flex', animation: 'marquee-left 25s linear infinite', width: 'max-content', gap: '1rem' }}>
            {[...ROW1_SKILLS, ...ROW1_SKILLS].map((s, i) => (
              <SkillBadge key={i} skill={s} />
            ))}
          </div>
          {/* Row 2 — right */}
          <div style={{ display: 'flex', animation: 'marquee-right 28s linear infinite', width: 'max-content', gap: '1rem' }}>
            {[...ROW2_SKILLS, ...ROW2_SKILLS].map((s, i) => (
              <SkillBadge key={i} skill={s} color="#06b6d4" />
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={sectionStyle}>
        <div style={containerStyle}>
          <Reveal>
            <SectionLabel>Experience</SectionLabel>
            <SectionTitle>My Journey</SectionTitle>
          </Reveal>
          <div style={{ marginTop: '3rem', position: 'relative', paddingLeft: '2.5rem' }}>
            {/* Animated vertical line */}
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: 'linear-gradient(to bottom, #7c3aed, #06b6d4)', borderRadius: 2, animation: 'draw-line 2s ease forwards' }} />
            <div style={{ position: 'absolute', left: -7, top: 0, width: 16, height: 16, borderRadius: '50%', background: 'linear-gradient(135deg,#a78bfa,#06b6d4)', boxShadow: '0 0 20px rgba(167,139,250,0.8)', animation: 'pulse-dot 2s ease-in-out infinite' }} />
            <Reveal delay={300}>
              <GlassCard hover style={{ padding: '1.75rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.15rem', color: 'white', marginBottom: '0.25rem' }}>Research & Development Intern</h3>
                    <p style={{ color: '#a78bfa', fontWeight: 600, fontSize: '0.95rem' }}>MIT-WPU Institute of Artificial Intelligence</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ background: 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '100px', padding: '0.3rem 0.9rem', fontSize: '0.8rem', color: '#a78bfa', fontWeight: 600 }}>Jun 2025 – Present</span>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.82rem', marginTop: '0.4rem' }}>📍 Pune, On-site</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['Machine Learning', 'Creative Problem Solving', 'Research'].map(t => (
                    <span key={t} style={tagStyle}>{t}</span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={sectionStyle}>
        <div style={containerStyle}>
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
            <SectionTitle>Let's Connect</SectionTitle>
            <p style={{ color: 'rgba(255,255,255,0.55)', textAlign: 'center', marginBottom: '2.5rem', fontSize: '1.05rem' }}>
              Open to collabs, research opportunities, and AI conversations.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
              {[
                { icon: '🎓', label: 'University Email', val: 'gargi.yekhande@mitwpu.edu.in', href: 'mailto:gargi.yekhande@mitwpu.edu.in' },
                { icon: '✉️', label: 'Personal Email', val: 'gargi007@gmail.com', href: 'mailto:gargi007@gmail.com' },
                { icon: '📱', label: 'WhatsApp', val: '+91 9284797366', href: 'https://wa.me/919284797366' },
                { icon: '💼', label: 'LinkedIn', val: 'gargi-yekhande', href: 'https://linkedin.com/in/gargi-yekhande' },
                { icon: '🐙', label: 'GitHub', val: 'agargi007', href: 'https://github.com/agargi007' },
                { icon: '📸', label: 'Instagram', val: '@a_gargi007', href: 'https://instagram.com/a_gargi007' },
              ].map(({ icon, label, val, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                  <GlassCard hover style={{ padding: '1.2rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{icon}</div>
                    <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
                    <div style={{ color: 'white', fontSize: '0.85rem', fontWeight: 600, wordBreak: 'break-all' }}>{val}</div>
                  </GlassCard>
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div style={{ maxWidth: 560, margin: '0 auto' }}>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ textAlign: 'center', padding: '2rem 1rem', borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem', fontSize: '1.4rem' }}>
          {[
            { icon: '💼', href: 'https://linkedin.com/in/gargi-yekhande' },
            { icon: '🐙', href: 'https://github.com/agargi007' },
            { icon: '📸', href: 'https://instagram.com/a_gargi007' },
          ].map(({ icon, href }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{ opacity: 0.7, transition: 'opacity 0.2s', textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}>
              {icon}
            </a>
          ))}
        </div>
        <p>Designed with ♥ by Gargi Yekhande · 2025</p>
      </footer>
    </div>
  )
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
      <span style={{ display: 'inline-block', background: 'rgba(167,139,250,0.15)', border: '1px solid rgba(167,139,250,0.3)', borderRadius: '100px', padding: '0.35rem 1rem', fontSize: '0.8rem', color: '#a78bfa', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600 }}>
        {children}
      </span>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ textAlign: 'center', fontSize: 'clamp(1.8rem,4vw,2.8rem)', fontWeight: 800, background: 'linear-gradient(135deg,#a78bfa,#06b6d4,#ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}>
      {children}
    </h2>
  )
}

function SkillBadge({ skill, color = '#a78bfa' }: { skill: string; color?: string }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        background: hov ? `rgba(167,139,250,0.15)` : 'rgba(255,255,255,0.06)',
        border: `1px solid ${hov ? color : 'rgba(255,255,255,0.1)'}`,
        borderRadius: '100px', padding: '0.55rem 1.2rem',
        whiteSpace: 'nowrap', cursor: 'default',
        transition: 'all 0.25s ease',
        transform: hov ? 'scale(1.05)' : 'scale(1)',
      }}>
      <span style={{ fontSize: '1rem' }}>{SKILL_ICONS[skill] || '•'}</span>
      <span style={{ fontSize: '0.88rem', fontWeight: 600, color: hov ? color : 'rgba(255,255,255,0.75)' }}>{skill}</span>
    </div>
  )
}

// ─── Shared styles ─────────────────────────────────────────────────────────────
const sectionStyle: React.CSSProperties = {
  padding: '6rem 1.5rem',
  position: 'relative',
  zIndex: 1,
}

const containerStyle: React.CSSProperties = {
  maxWidth: 1100,
  margin: '0 auto',
}

const navPillStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '100px',
  padding: '0.45rem 1.1rem',
  color: 'rgba(255,255,255,0.8)',
  fontSize: '0.9rem',
  cursor: 'pointer',
  fontFamily: 'inherit',
  transition: 'all 0.2s ease',
}

const glassOutlineBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.2)',
  borderRadius: '12px',
  padding: '0.9rem 2rem',
  color: 'white',
  fontWeight: 700,
  fontSize: '1rem',
  cursor: 'pointer',
  fontFamily: 'inherit',
  transition: 'all 0.2s ease',
}

const skillChipStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '100px',
  padding: '0.45rem 1rem',
  fontSize: '0.85rem',
  color: 'rgba(255,255,255,0.75)',
  whiteSpace: 'nowrap',
  fontWeight: 500,
}

const tagStyle: React.CSSProperties = {
  background: 'rgba(167,139,250,0.15)',
  border: '1px solid rgba(167,139,250,0.25)',
  borderRadius: '6px',
  padding: '0.2rem 0.6rem',
  fontSize: '0.75rem',
  color: '#a78bfa',
  fontWeight: 600,
}
