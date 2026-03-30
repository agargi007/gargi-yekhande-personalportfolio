'use client'

import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'

export const Route = createFileRoute('/')({
  component: PortfolioPage,
})

const TYPEWRITER_PHRASES = [
  'AI Intern @ MIT-WPU Institute of AI',
  'Deep Learning & ML Enthusiast',
  'Hackathon Builder & Researcher',
  'Building AI for Social Good',
  'CS Student · Pune, India',
]

const NAV_LINKS = ['about', 'projects', 'skills', 'experience', 'achievements', 'contact']

const PROJECTS = [
  ['🌫️', 'PocketAQI', 'Real-time AQI monitoring system with automated AI report generation using LLaMA 3 and Groq', ['Python', 'LLaMA 3', 'Groq', 'Data Visualization'], true],
  ['⚖️', 'SAHELI AI', 'Legal aid platform for rural women in India with multilingual support and nearby lawyer discovery', ['Python', 'NLP', 'Flask', 'Multilingual AI'], true],
  ['🌊', 'Underwater Trash Detection', 'Real-time debris detection & tracking with geoscaled heatmaps for environmental cleanup', ['Python', 'YOLOv8', 'DeepSORT'], false],
  ['🔐', 'IoT-Bot Attack Detection', 'ML models on a 3.6M-record IoT dataset using SMOTE and feature selection', ['Machine Learning', 'Python'], false],
  ['😊', 'BhavanaAI', 'Emotion analysis via face, audio and text with a mood-based recommendation engine', ['Python', 'Flask', 'HTML/CSS'], false],
  ['💰', 'Dhansutra', 'AI-powered personal finance tracker with real-time visualization and smart budget guidance', ['Python', 'AI Integration'], false],
  ['🍳', 'Culinary Bot — Fridge to Table', 'AI recipe generation from available fridge ingredients', ['Next.js', 'Tailwind CSS'], false],
  ['🏃', 'AI Personalized Workout Generator', 'Custom fitness plans generated through Gemini API', ['HTML5', 'Gemini API'], false],
  ['💊', 'AI Disease Risk Predictor', 'ML-based health risk prediction and insight utility', ['Python', 'Gemini API'], false],
  ['😄', 'Monthly Mood Tracker', 'Emotional wellness tracking dashboard with monthly trends', ['JavaScript', 'HTML5', 'Netlify'], false],
  ['⚖️', 'AI BMI Calculator + Gemini', 'Smart BMI analysis with AI-generated guidance', ['Flask', 'Gemini API'], false],
  ['🎮', 'Rock Paper Scissors', 'Fun interactive browser game', ['Flask', 'HTML/CSS/JS'], false],
] as const

function useTypewriter() {
  const [text, setText] = useState('')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const phrase = TYPEWRITER_PHRASES[phraseIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex < phrase.length) {
      timeout = setTimeout(() => setCharIndex((prev) => prev + 1), 55)
    } else if (!deleting && charIndex === phrase.length) {
      timeout = setTimeout(() => setDeleting(true), 1800)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((prev) => prev - 1), 28)
    } else {
      setDeleting(false)
      setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length)
    }

    setText(phrase.slice(0, charIndex))
    return () => clearTimeout(timeout)
  }, [charIndex, deleting, phraseIndex])

  return text
}

function useReveal<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}

function useCountUp(target: number, start: boolean) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    let frame = 0
    const totalFrames = 48
    const loop = () => {
      frame += 1
      const progress = Math.min(frame / totalFrames, 1)
      setValue(Math.round(target * progress))
      if (progress < 1) requestAnimationFrame(loop)
    }
    requestAnimationFrame(loop)
  }, [start, target])
  return value
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1)
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 700ms ease ${delay}ms, transform 700ms ease ${delay}ms`,
        willChange: 'transform, opacity',
      }}
    >
      {children}
    </div>
  )
}

function GlassCard({ children, className = '', style = {} }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={className} style={{ ...glassStyle, ...style }}>
      {children}
    </div>
  )
}

function PortfolioPage() {
  const typedText = useTypewriter()
  const [cursor, setCursor] = useState({ x: -500, y: -500 })
  const [progress, setProgress] = useState(0)
  const [navSolid, setNavSolid] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const { ref: statRef, visible: statVisible } = useReveal<HTMLDivElement>()

  const projectsBuilt = useCountUp(12, statVisible)
  const eventsCount = useCountUp(3, statVisible)
  const languagesCount = useCountUp(5, statVisible)

  useEffect(() => {
    const onMouse = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY })
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
      setNavSolid(window.scrollY > 16)
    }
    window.addEventListener('mousemove', onMouse)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => {
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileMenu(false)
  }

  const tickerSkills = useMemo(
    () => [
      'Python',
      'Deep Learning',
      'Machine Learning',
      'Computer Vision',
      'LLaMA 3',
      'Groq',
      'NLP',
      'YOLOv8',
      'Flask',
      'Data Analysis',
      'AI for Social Good',
    ],
    [],
  )

  return (
    <div className="portfolio-page">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <div className="cursor-glow" style={{ left: cursor.x - 150, top: cursor.y - 150 }} />
      <div className="blob-layer" aria-hidden>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <nav className="sticky-nav" style={navSolid ? navActiveStyle : undefined}>
        <button className="logo-gradient" onClick={() => jumpTo('hero')}>
          GY
        </button>
        <div className="desktop-nav">
          {NAV_LINKS.map((link) => (
            <button key={link} className="nav-link" onClick={() => jumpTo(link)}>
              {link[0].toUpperCase() + link.slice(1)}
            </button>
          ))}
        </div>
        <button className="hamburger" onClick={() => setMobileMenu((prev) => !prev)} aria-label="menu">
          ☰
        </button>
        {mobileMenu && (
          <div className="mobile-menu">
            {NAV_LINKS.map((link) => (
              <button key={link} className="nav-link mobile" onClick={() => jumpTo(link)}>
                {link[0].toUpperCase() + link.slice(1)}
              </button>
            ))}
          </div>
        )}
      </nav>

      <main>
        <section id="hero" className="section hero">
          <Reveal>
            <p className="eyebrow">AI & Data Science</p>
            <h1 className="hero-title">
              Hi, I&apos;m <span className="shimmer-name">Gargi Yekhande</span>
            </h1>
            <p className="typewriter">
              {typedText}
              <span className="cursor">|</span>
            </p>
            <p className="hero-bio">
              Computer Science student at MIT World Peace University, Pune, specializing in AI & Data Science. AI Intern at MIT-WPU Institute of Artificial Intelligence. Passionate about Deep Learning, ML pipelines, computer vision, and building AI applications — from environmental monitoring to legal aid for rural women — that solve real-world problems.
            </p>
            <div className="opportunity-badge">
              <span className="pulse-dot" /> Open to Opportunities
            </div>
            <div className="hero-ctas">
              <button className="cta-primary" onClick={() => jumpTo('projects')}>View My Work ✦</button>
              <button className="cta-outline" onClick={() => jumpTo('contact')}>Say Hello →</button>
            </div>
          </Reveal>
          <div className="ticker-shell">
            <div className="ticker-track pause-on-hover">
              {[...tickerSkills, ...tickerSkills].map((skill, i) => (
                <span key={`${skill}-${i}`} className="pill">{skill}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <Reveal><SectionHeading title="About" subtitle="Who I Am" /></Reveal>
          <div className="about-grid">
            <Reveal>
              <div className="avatar-wrap">
                <div className="avatar-ring" />
                <img src="/headshot-on-white.jpg" alt="Gargi Yekhande" className="avatar-img" onError={(e) => { (e.currentTarget.style.display = 'none') }} />
                <span className="avatar-fallback shimmer-name">GY</span>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <GlassCard style={{ padding: '1.5rem' }}>
                <p className="body-copy">I&apos;m a Computer Science student at MIT World Peace University, Pune, majoring in AI & Data Science. I&apos;ve worked as an AI Intern at MIT-WPU&apos;s Institute of Artificial Intelligence, researching Artificial Neural Networks, the SHMS algorithm, and metaheuristic optimization. I love building real-world AI pipelines — from underwater trash detection using YOLOv8, to AQI monitoring with LLaMA 3, to legal aid tools for rural women in local Indian languages. I&apos;ve competed in hackathons, participated in expos, earned certifications across ML, cloud, and data tools, and beyond code I pursue Kathak classical dance, write technical blogs, volunteer actively, and have been part of event operations teams.</p>
              </GlassCard>
              <div className="stats-grid" ref={statRef}>
                <GlassCard style={{ padding: '1rem' }}><h3>{projectsBuilt}+</h3><p>Projects Built</p></GlassCard>
                <GlassCard style={{ padding: '1rem' }}><h3>{eventsCount}</h3><p>Hackathons & Expos</p></GlassCard>
                <GlassCard style={{ padding: '1rem' }}><h3>{languagesCount}</h3><p>Languages Spoken</p></GlassCard>
                <GlassCard style={{ padding: '1rem' }}><h3>AI</h3><p>Intern @ MIT-WPU</p></GlassCard>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="projects" className="section">
          <Reveal><SectionHeading title="Projects" subtitle="Things I&apos;ve Built ✦" /></Reveal>
          <div className="carousel-shell pause-on-hover">
            <div className="carousel-track">
              {[...PROJECTS, ...PROJECTS].map(([emoji, title, desc, tags, featured], index) => (
                <GlassCard key={`${title}-${index}`} className={`project-card ${featured ? 'featured-project' : ''}`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="project-emoji">{emoji}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <div className="tag-row">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a href="https://github.com/agargi007" target="_blank" rel="noreferrer">GitHub →</a>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <Reveal><SectionHeading title="Skills" subtitle="My Toolkit 🧰" /></Reveal>
          <SkillRows />
        </section>

        <section id="experience" className="section">
          <Reveal><SectionHeading title="Experience" subtitle="Experience" /></Reveal>
          <ExperienceTimeline />
        </section>

        <section id="achievements" className="section">
          <Reveal><SectionHeading title="Achievements" subtitle="Hackathons, Expos & Certifications" /></Reveal>
          <AchievementsSection />
        </section>

        <section id="beyond" className="section">
          <Reveal><SectionHeading title="Beyond the Code ✨" subtitle="Beyond the Code ✨" /></Reveal>
          <BeyondSection />
        </section>

        <section id="contact" className="section">
          <Reveal><SectionHeading title="Contact" subtitle="Let&apos;s Connect 💬" /></Reveal>
          <p className="contact-sub">Open to research collabs, internships, and AI conversations.</p>
          <ContactSection />
        </section>
      </main>

      <footer className="footer">
        <p>Designed with 💜 by Gargi Yekhande · 2025</p>
        <div className="footer-socials">
          <a href="https://github.com/agargi007" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/gargiyekhande" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/a_gargi007" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:gargi.yekhande@mitwpu.edu.in">Email</a>
        </div>
      </footer>
    </div>
  )
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="section-heading">
      <p>{title}</p>
      <h2 className="shimmer-name">{subtitle}</h2>
    </div>
  )
}

function SkillRows() {
  const row1 = ['Python (Expert)', 'C (Mid)', 'C++ (Mid)', 'SQL/MySQL (Mid)', 'JavaScript (Mid)', 'HTML5 (Advanced)', 'CSS3 (Advanced)', 'Flask (Mid)', 'Django (Beginner)', 'OpenCV (Mid)', 'Pandas (Advanced)', 'NumPy (Advanced)', 'Scikit-learn (Advanced)', 'YOLOv8 (Mid)']
  const row2 = ['Git/GitHub', 'Google Gemini API', 'Groq', 'LLaMA 3', 'Wireshark', 'Cisco Packet Tracer', 'Power BI', 'VS Code', 'Netlify', 'Next.js', 'Tailwind CSS', 'OpenAI Gym', 'DeepSORT', 'AWS']
  const domains = ['Machine Learning', 'Deep Learning', 'Data Analysis', 'Computer Vision', 'Web Development', 'IoT Security', 'NLP', 'Multilingual AI', 'Environmental AI', 'LLM Applications', 'Metaheuristic Optimization', 'Social Impact Tech']
  const softSkills = ['Problem Solving', 'Research Skills', 'Teamwork', 'Content Writing', 'Pitching Ideas', 'Adaptability', 'Volunteering', 'Event Operations', 'Presentation Skills', 'Creative Direction']
  return (
    <>
      <div className="ticker-shell"><div className="ticker-track pause-on-hover">{[...row1, ...row1].map((item, i) => <span key={`r1-${i}`} className="pill">{item}</span>)}</div></div>
      <div className="ticker-shell"><div className="ticker-track reverse pause-on-hover">{[...row2, ...row2].map((item, i) => <span key={`r2-${i}`} className="pill cyan">{item}</span>)}</div></div>
      <div className="pill-grid">{domains.map((item) => <span key={item} className="pill">{item}</span>)}</div>
      <div className="pill-grid soft">{softSkills.map((item) => <span key={item} className="pill muted">{item}</span>)}</div>
    </>
  )
}

function ExperienceTimeline() {
  return (
    <div className="timeline">
      <div className="timeline-line" />
      {[{
        title: 'Artificial Intelligence Intern', org: 'MIT-WPU Institute of Artificial Intelligence', date: 'Jun 2025 – Jul 2025 · Pune · On-site', bullets: [
          'Gained in-depth understanding of Artificial Neural Networks (ANN) and metaheuristic optimization algorithms',
          'Researched the SHMS algorithm and applied AI concepts to theoretical models',
          'Collaborated with mentors to analyze ML architectures for academic research',
        ], tags: ['Machine Learning', 'ANN', 'Metaheuristic Optimization', 'Python', 'Research'],
      }, {
        title: 'Integrated B.Tech — Computer Science (AI & Data Science)', org: 'MIT World Peace University', date: 'Aug 2023 – Present', bullets: ['Relevant coursework: Artificial Intelligence, Data Structures, Database Management, IoT'], tags: ['AI', 'Data Science', 'Python', 'C++', 'Web Development'],
      }, {
        title: 'Higher Secondary (CBSE)', org: 'Pawar Public School', date: 'Completed 2023 · Percentage: 90%', bullets: [], tags: [],
      }].map((item) => (
        <Reveal key={item.title}>
          <div className="timeline-item">
            <span className="timeline-dot" />
            <GlassCard style={{ padding: '1.2rem' }}>
              <h3>{item.title}</h3><p className="org">{item.org}</p><p className="date">{item.date}</p>
              {item.bullets.length > 0 && <ul>{item.bullets.map((point) => <li key={point}>{point}</li>)}</ul>}
              <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </GlassCard>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

function AchievementsSection() {
  const hacks = [
    ['🏆', 'Symbiosis Protech Hackathon', 'Consolation Prize Winner · Built an innovative tech solution competing against teams across colleges'],
    ['🚀', 'Innovision Project Expo', 'Participant · Showcased original project to judges and industry professionals at MIT-WPU'],
    ['🎯', 'X-FAIR Ideathon', 'Participant · Pitched and developed an original idea with innovation-focused presentation'],
  ]
  const certs = [
    ['🤖', 'OpenCV Workshop', 'MIT WPU Robotics Club', 'Feb 2026'],
    ['☁️', 'AWS Workshop', 'Amazon Web Services', '2025'],
    ['📊', 'ML Crash Course (Linear & Logistic Regression)', 'Google Developers', 'Feb 2025'],
    ['📈', 'Power BI Training', 'Simplilearn', 'Sep–Oct 2025'],
    ['🕉️', 'Intro to Bharatiya Knowledge System (IKS)', 'Bharatiya Vidya', 'Mar 2024'],
    ['💰', 'Intro to Personal Financial Planning', 'Indiana University via EdX', 'Mar 2024'],
    ['🧠', 'Intro to Social-Emotional Learning (SEL)', 'UCR University Extension', 'Feb 2024'],
  ]
  return (
    <>
      <h3 className="subheading">Hackathons & Expos</h3>
      <div className="ticker-shell"><div className="ticker-track pause-on-hover">{[...hacks, ...hacks].map(([icon, title, text], i) => (
        <GlassCard key={`${title}-${i}`} className="trophy-card"><h4>{icon} {title}</h4><p>{text}</p></GlassCard>
      ))}</div></div>
      <h3 className="subheading">Certifications & Workshops</h3>
      <div className="cert-grid">{certs.map(([icon, cert, issuer, date]) => (
        <Reveal key={cert}><GlassCard style={{ padding: '1rem' }}><h4>{icon} {cert}</h4><p>{issuer}</p><span className="date-pill">{date}</span></GlassCard></Reveal>
      ))}</div>
    </>
  )
}

function BeyondSection() {
  const cards = [
    ['💃', 'Kathak Classical Dance', 'Pursuing since 2015. Completed 4 stages with First Class distinction, Akhil Bharatiya Gandharva Mahavidyalaya Mandal'],
    ['✍️', 'Content Writing', 'Authors technical blogs and creative articles. Secured A Grade in Maharashtra Government Drawing Exams'],
    ['🤝', 'Volunteering', 'Active volunteer for the Social Leadership Development Programme (SLDP) at MIT-WPU'],
    ['🎪', "RIDE '25 — Team Operations", "Part of the core operations team for RIDE '25. Managed Creatives, Backstage coordination, and Felicitation ceremonies"],
  ]
  const langs = ['🇬🇧 English · Professional', '🇮🇳 Hindi · Native', '🇮🇳 Marathi · Native', '🇹🇷 Turkish · Basic', '🇪🇸 Spanish · Broken', '🇫🇷 French · Broken']
  return (
    <>
      <div className="beyond-grid">{cards.map(([icon, title, text]) => <Reveal key={title}><GlassCard style={{ padding: '1rem' }}><h4>{icon} {title}</h4><p>{text}</p></GlassCard></Reveal>)}</div>
      <div className="pill-grid">{langs.map((item) => <span key={item} className="pill">{item}</span>)}</div>
    </>
  )
}

function ContactSection() {
  const chips = [
    ['✉️', 'gargi.yekhande@mitwpu.edu.in', 'mailto:gargi.yekhande@mitwpu.edu.in'],
    ['✉️', 'gargiavinash1@gmail.com', 'mailto:gargiavinash1@gmail.com'],
    ['📱', '+91 9284797366', 'https://wa.me/919284797366'],
    ['💼', 'linkedin.com/in/gargiyekhande', 'https://linkedin.com/in/gargiyekhande'],
    ['🐙', 'github.com/agargi007', 'https://github.com/agargi007'],
    ['📸', '@a_gargi007', 'https://instagram.com/a_gargi007'],
  ]
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'loading'>('idle')
  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('loading')
    const formData = new FormData(event.currentTarget)
    formData.append('access_key', 'YOUR_WEB3FORMS_ACCESS_KEY')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })
      setStatus(response.ok ? 'success' : 'error')
      if (response.ok) event.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <div className="contact-grid">{chips.map(([icon, value, href]) => <a key={value} href={href} className="contact-chip" target="_blank" rel="noreferrer">{icon} {value}</a>)}</div>
      <GlassCard style={{ maxWidth: 760, margin: '1.2rem auto 0', padding: '1rem' }}>
        <form onSubmit={onSubmit} className="contact-form">
          <input required placeholder="Name" name="name" />
          <input required type="email" placeholder="Email" name="email" />
          <textarea required name="message" placeholder="Message" rows={5} />
          <button type="submit" className="cta-primary">{status === 'loading' ? 'Sending...' : 'Send'}</button>
          {status === 'success' && <p className="success">Message sent successfully!</p>}
          {status === 'error' && <p className="error">Unable to send. Please try again.</p>}
        </form>
      </GlassCard>
    </>
  )
}

const glassStyle: CSSProperties = {
  backdropFilter: 'blur(24px)',
  background: 'rgba(255,255,255,0.06)',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 20,
}

const navActiveStyle: CSSProperties = {
  backdropFilter: 'blur(20px)',
  background: 'rgba(10,10,15,0.7)',
  borderBottom: '1px solid rgba(255,255,255,0.08)',
}
