import { motion } from 'framer-motion'
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  ContactRound,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  ArrowUp,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import ProjectDetailsDialog from './components/ProjectDetailsDialog'
import { aboutBadges, certifications, experienceEntries, navItems, projectCards, roles, skillGroups } from './data/portfolio'
import type { ProjectCard } from './data/portfolio'

const RESUME_PATH = '/resume/Ramana-A-Resume.pdf'
type ThemeMode = 'light' | 'dark'

function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') {
      return 'light'
    }

    const savedTheme = window.localStorage.getItem('portfolio-theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const [activeSection, setActiveSection] = useState('home')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [resumeAvailable, setResumeAvailable] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null)
  const [typedText, setTypedText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0
      setScrollProgress(progress)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    if (!finePointer.matches || reducedMotion.matches) {
      return
    }

    const root = document.documentElement
    let idleTimeout = 0
    const handlePointerActivity = (event: PointerEvent) => {
      root.style.setProperty('--cursor-x', `${event.clientX}px`)
      root.style.setProperty('--cursor-y', `${event.clientY}px`)
      root.classList.add('cursor-active')
      root.classList.remove('cursor-idle')
      window.clearTimeout(idleTimeout)
      idleTimeout = window.setTimeout(() => root.classList.add('cursor-idle'), 1000)
    }

    window.addEventListener('pointermove', handlePointerActivity, { passive: true })
    window.addEventListener('pointerdown', handlePointerActivity, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerActivity)
      window.removeEventListener('pointerdown', handlePointerActivity)
      window.clearTimeout(idleTimeout)
      root.classList.remove('cursor-active', 'cursor-idle')
      root.style.removeProperty('--cursor-x')
      root.style.removeProperty('--cursor-y')
    }
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      { threshold: [0.3, 0.5, 0.75], rootMargin: '-10% 0px -35% 0px' },
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const activeRole = roles[roleIndex]
    const isComplete = typedText.length >= activeRole.length

    if (isDeleting) {
      const timeout = window.setTimeout(() => {
        if (typedText.length > 0) {
          setTypedText(activeRole.slice(0, typedText.length - 1))
        } else {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }, 55)
      return () => window.clearTimeout(timeout)
    }

    const timeout = window.setTimeout(() => {
      if (!isComplete) {
        setTypedText(activeRole.slice(0, typedText.length + 1))
      } else {
        setIsDeleting(true)
      }
    }, 90)

    return () => window.clearTimeout(timeout)
  }, [typedText, isDeleting, roleIndex])

  useEffect(() => {
    const checkResume = async () => {
      try {
        const response = await fetch(RESUME_PATH, { method: 'HEAD' })
        setResumeAvailable(response.ok)
      } catch {
        setResumeAvailable(false)
      }
    }

    void checkResume()
  }, [])

  const currentRoleText = useMemo(() => typedText || roles[0], [typedText])

  const handleDownloadResume = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!resumeAvailable) {
      event.preventDefault()
      window.alert('Resume PDF is not available yet. Please add the actual PDF to public/resume/Ramana-A-Resume.pdf.')
    }
  }

  const handleBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(125,211,252,0.25),_transparent_35%),linear-gradient(135deg,#f3fbff_0%,#eef4ff_35%,#edf2ff_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.18),_transparent_28%),linear-gradient(135deg,#020817_0%,#0f172a_40%,#111827_100%)] dark:text-slate-100">
      <div className="cursor-effect" aria-hidden="true" />
      <div className="fixed left-0 top-0 z-[60] h-1 w-full bg-slate-200/40 dark:bg-slate-800/70">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/60">
        <div className="section-shell flex items-center justify-between py-3">
          <a href="#home" onClick={handleBrandClick} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-sm font-bold text-white shadow-soft">
              RA
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                Ramana A
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  activeSection === item.href.slice(1)
                    ? 'text-cyan-600 dark:text-cyan-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle theme={theme} onToggle={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))} />
            <a
              href={RESUME_PATH}
              download="Ramana-A-Resume.pdf"
              onClick={handleDownloadResume}
              className="hidden items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 transition hover:bg-cyan-500 hover:text-white dark:border-cyan-400/40 dark:bg-cyan-500/10 dark:text-cyan-200 dark:hover:bg-cyan-500 dark:hover:text-white sm:inline-flex"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm lg:hidden dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="section-shell pb-4 lg:hidden">
            <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-4 shadow-soft dark:border-slate-700 dark:bg-slate-900/85">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                      activeSection === item.href.slice(1)
                        ? 'bg-cyan-50 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={RESUME_PATH}
                  download="Ramana-A-Resume.pdf"
                  onClick={handleDownloadResume}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </nav>
            </div>
          </div>
        )}
      </header>

      <main className="section-shell space-y-8 pb-10">
        <section id="home" className="relative scroll-mt-28 pb-18 pt-14 sm:pt-18 lg:pb-24 lg:pt-20">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {[...Array(14)].map((_, index) => (
              <span
                key={index}
                className="particle"
                style={{
                  left: `${(index * 11) % 100}%`,
                  top: `${(index * 17) % 85}%`,
                  animationDelay: `${index * 0.8}s`,
                  opacity: 0.35 + (index % 5) * 0.12,
                }}
              />
            ))}
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1.5 text-sm font-medium text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                <Sparkles className="h-4 w-4" />
                Hello, I&apos;m
              </div>

              <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-7xl">
                <span className="gradient-text">Ramana A</span>
              </h1>

              <div className="mt-3 flex min-h-[42px] items-center text-xl font-semibold text-slate-600 dark:text-slate-300 sm:text-2xl">
                <span className="text-cyan-600 dark:text-cyan-300">{currentRoleText}</span>
                <span className="ml-2 inline-block h-6 w-[2px] animate-pulse bg-cyan-500" aria-hidden="true" />
              </div>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
                I&apos;m a Computer Science Engineering graduate specializing in Digital Analytics, with knowledge of Adobe Analytics, Google Analytics 4 (GA4), and Google Tag Manager (GTM). Skilled in analytics implementation, event tracking, data collection, and reporting, with an understanding of Props, eVars, success events, dimensions, and metrics. Experienced in tracking validation, data analysis, and troubleshooting, with additional experience in frontend development and RAG-based healthcare applications.
              </p>

              <p className="mt-3 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300">
                I enjoy combining analytics, frontend development, and data-driven problem solving to build meaningful digital experiences.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href="#contact" className="hire-cta inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:translate-y-[-1px]">
                  <span className="hire-cta-text">Hire Me</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={RESUME_PATH}
                  download="Ramana-A-Resume.pdf"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href="https://linkedin.com/in/ramana-a-567b642a2/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <svg viewBox="0 0 448 512" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 84 0 54.3a53.79 53.79 0 0 1 107.58 0c0 29.7-24.09 53.8-53.79 53.8zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.6V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.4 61.9 111.4 142.3V448z" />
                  </svg>
                </a>
                <a
                  href="mailto:ramana.official.edu@gmail.com"
                  aria-label="Email Ramana"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <Mail className="h-5 w-5" />
                </a>
                <a
                  href="#contact"
                  aria-label="Contact form"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                >
                  <ContactRound className="h-5 w-5" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-cyan-400/20 via-blue-500/10 to-violet-500/20 blur-3xl" />
              <div className="overflow-hidden rounded-[30px] border border-white/70 bg-white/70 p-4 shadow-soft backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/80">
                <div className="rounded-[24px] border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-slate-50 to-violet-500/10 p-6 dark:from-slate-900 dark:via-slate-900 dark:to-violet-500/10">
                  <div className="flex items-center justify-between">
                    <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
                      Analytics stack
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-soft">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    {['Adobe Analytics', 'Adobe Launch', 'GA4', 'GTM', 'Report Generation'].map((item) => (
                      <div key={item} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 transition-all duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-soft dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-cyan-400">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{item}</span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-xs font-bold text-white">
                          ✓
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className={`fixed bottom-4 left-1/2 z-40 -translate-x-1/2 transition-opacity ${scrollProgress > 0 ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
            <a href="#about" className="flex flex-col items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300">
              Scroll down
              <ChevronDown className="h-5 w-5 animate-bounce" />
            </a>
          </div>
        </section>

        <motion.section id="about" className="section-panel scroll-mt-28 rounded-[30px] px-4 py-18 sm:px-6 sm:py-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }}>
          <div className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">About</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">About Me</h2>
            </div>
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative mx-auto aspect-square w-full max-w-sm">
              <div className="absolute inset-5 rounded-full bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-violet-500/20 blur-2xl" />
              <div className="relative h-full w-full overflow-hidden rounded-full border border-slate-200 bg-white/80 p-3 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
                <img
                  src="/images/ramana-profile.jpg"
                  alt="Ramana A portrait"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>

            <div>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                I&apos;m a Computer Science Engineering graduate from INFO Institute of Engineering, Coimbatore, with an interest in Digital Analytics and frontend development. My practical learning includes Adobe Analytics, Adobe Launch, GA4, GTM, event tracking, dataLayer implementation, form tracking, debugging, and data validation. I also completed a frontend development internship at Xerago E-Biz Services Private Ltd and developed a secure healthcare knowledge retrieval project using Retrieval-Augmented Generation (RAG).
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {aboutBadges.map((badge) => (
                  <div key={badge.label} className="rounded-2xl border border-slate-200 bg-white/80 p-4 dark:border-slate-700 dark:bg-slate-900/80">
                    <div className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      {badge.label}
                    </div>
                    <div className="mt-2 text-sm font-medium leading-6 text-slate-700 dark:text-slate-200">{badge.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={RESUME_PATH}
                  download="Ramana-A-Resume.pdf"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-soft"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <a href="#contact" className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-300 hover:text-cyan-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300">
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section id="projects" className="section-panel scroll-mt-28 rounded-[30px] px-4 py-18 sm:px-6 sm:py-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
          <div className="mb-10 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Projects</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Featured Work</h2>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            {projectCards.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-[28px] border border-slate-200 bg-white/80 p-5 shadow-soft transition hover:-translate-y-1 hover:border-cyan-300/70 dark:border-slate-700 dark:bg-slate-900/80"
              >
                <div className="rounded-[22px] border border-slate-200 bg-gradient-to-br from-cyan-500/8 via-white to-violet-500/8 p-5 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-violet-500/10">
                  <div className="mb-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="rounded-full border border-slate-200 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                  {project.details ? (
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
                      <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 dark:border-slate-700 dark:bg-slate-800">{project.details.duration}</span>
                      <span className="rounded-full border border-slate-200 bg-white/70 px-3 py-1 dark:border-slate-700 dark:bg-slate-800">{project.details.type}</span>
                    </div>
                  ) : null}
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

                  <ul className="mt-5 space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {project.details || project.liveUrl ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.details ? (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                        >
                          View Details
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      ) : null}
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white"
                        >
                          Live Demo
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section id="experience" className="section-panel scroll-mt-28 rounded-[30px] px-4 py-18 sm:px-6 sm:py-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Experience</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Professional Journey</h2>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-cyan-400 via-violet-400 to-transparent dark:from-cyan-400 dark:via-violet-400" />

            <div className="space-y-8">
              {experienceEntries.map((entry) => (
                <motion.article
                  key={entry.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45 }}
                  className="relative rounded-[26px] border border-slate-200 bg-white/80 p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900/80"
                >
                  <div className="absolute left-[-27px] top-8 h-4 w-4 rounded-full border-4 border-white bg-gradient-to-r from-cyan-500 to-violet-600 shadow-soft dark:border-slate-900" />

                  <div className="pl-8 md:pl-10">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
                          <BriefcaseBusiness className="h-4 w-4" />
                          {entry.company}
                        </div>
                        <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{entry.role}</h3>
                      </div>
                      <div className="text-sm font-semibold text-slate-500 dark:text-slate-400">{entry.duration}</div>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                      <MapPin className="h-4 w-4" />
                      <span>{entry.location}</span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                      {entry.responsibilities.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-cyan-500 to-violet-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="skills" className="section-panel scroll-mt-28 rounded-[30px] px-4 py-18 sm:px-6 sm:py-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Skills</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Core Expertise</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="rounded-[26px] border border-slate-200 bg-white/80 p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900/80"
              >
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="section-panel rounded-[30px] px-4 py-18 sm:px-6 sm:py-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Certifications</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Credentials</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {certifications.map((certification) => (
              <div key={certification} className="rounded-[24px] border border-slate-200 bg-white/80 p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white shadow-soft">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <p className="text-base font-semibold leading-7 text-slate-800 dark:text-slate-200">{certification}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section id="contact" className="section-panel scroll-mt-28 rounded-[30px] px-4 pb-20 pt-18 sm:px-6 sm:pb-24 sm:pt-20" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.55 }}>
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Contact</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">Let&apos;s Connect</h2>
          </div>

          <div className="max-w-3xl">
            <div className="rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900/80">
              <p className="text-base leading-8 text-slate-600 dark:text-slate-300">
                I&apos;m open to discussing opportunities in digital analytics, GA4/GTM implementation, frontend development, and related projects.
              </p>

              <div className="mt-6 space-y-4 text-sm text-slate-700 dark:text-slate-200">
                <a href="mailto:ramana.official.edu@gmail.com" className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 hover:border-cyan-300 dark:border-slate-700 dark:hover:border-cyan-400">
                  <Mail className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />
                  <span>ramana.official.edu@gmail.com</span>
                </a>
                <a href="tel:+919655655924" className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 hover:border-cyan-300 dark:border-slate-700 dark:hover:border-cyan-400">
                  <Phone className="h-5 w-5 text-cyan-600 dark:text-cyan-300" />
                  <span>+91 9655655924</span>
                </a>
                <a href="https://linkedin.com/in/ramana-a-567b642a2/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-slate-200 p-3 hover:border-cyan-300 dark:border-slate-700 dark:hover:border-cyan-400">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-cyan-600 dark:text-cyan-300" aria-hidden="true">
                    <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.4 9.9h3.1V18H5.4V9.9Zm5.2 0h2.97v1.12h.04c.41-.78 1.43-1.6 2.95-1.6 3.15 0 3.73 2.07 3.73 4.76V18h-3.1v-16.9h3.1v2.25c.13-.29.9-1.7 2.5-1.7 2.66 0 3.14 1.75 3.14 4.03V18h-3.1v-16.9H10.6Z" />
                  </svg>
                  <span>https://linkedin.com/in/ramana-a-567b642a2/</span>
                </a>
              </div>
            </div>

          </div>
        </motion.section>
      </main>

      {selectedProject ? (
        <ProjectDetailsDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
      ) : null}

      <motion.footer
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="relative mt-8 overflow-hidden border-t border-slate-200/70 bg-white/70 py-12 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70 sm:py-14"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-violet-600" />
        <div className="section-shell">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-8">
            <div>
              <a href="#home" onClick={handleBrandClick} aria-label="Ramana A. — back to home" className="inline-block text-2xl font-black tracking-tight gradient-text">
                Ramana A.
              </a>
              <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">Digital Analytics | GA4 &amp; GTM</p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
                Passionate about Digital Analytics, website tracking, data-driven insights, and building responsive web experiences.
              </p>
            </div>

            <nav aria-label="Footer navigation">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white">Quick Navigation</h2>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-sm text-slate-600 transition-colors hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-400 dark:hover:text-cyan-300">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white">Connect With Me</h2>
              <div className="mt-4 flex gap-3">
                <a
                  href="https://linkedin.com/in/ramana-a-567b642a2/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile (opens in a new tab)"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-700 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-cyan-300 dark:hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                >
                  <svg viewBox="0 0 448 512" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 84 0 54.3a53.79 53.79 0 0 1 107.58 0c0 29.7-24.09 53.8-53.79 53.8zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.6V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.4 61.9 111.4 142.3V448z" />
                  </svg>
                </a>
                <a
                  href="mailto:ramana.official.edu@gmail.com"
                  aria-label="Email Ramana"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-700 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-cyan-300 dark:hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="https://github.com/Ramana-98"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (opens in a new tab)"
                  className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-cyan-300 hover:text-cyan-700 hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-400 dark:hover:text-cyan-300 dark:hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
                >
                  <svg viewBox="0 0 19 19" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path fillRule="evenodd" clipRule="evenodd" d="M9.356 1.85C5.05 1.85 1.57 5.356 1.57 9.694a7.84 7.84 0 0 0 5.324 7.44c.387.079.528-.168.528-.376 0-.182-.013-.805-.013-1.454-2.165.467-2.616-.935-2.616-.935-.349-.91-.864-1.143-.864-1.143-.71-.48.051-.48.051-.48.787.051 1.2.805 1.2.805.695 1.194 1.817.857 2.268.649.064-.507.27-.857.49-1.052-1.728-.182-3.545-.857-3.545-3.87 0-.857.31-1.558.8-2.104-.078-.195-.349-1 .077-2.078 0 0 .657-.208 2.14.805a7.5 7.5 0 0 1 1.946-.26c.657 0 1.328.092 1.946.26 1.483-1.013 2.14-.805 2.14-.805.426 1.078.155 1.883.078 2.078.502.546.799 1.247.799 2.104 0 3.013-1.818 3.675-3.558 3.87.284.247.528.714.528 1.454 0 1.052-.012 1.896-.012 2.156 0 .208.142.455.528.377a7.84 7.84 0 0 0 5.324-7.441c.013-4.338-3.48-7.844-7.773-7.844Z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-900 dark:text-white">Contact Information</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                  <a href="mailto:ramana.official.edu@gmail.com" className="break-all transition-colors hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:hover:text-cyan-300">
                    ramana.official.edu@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
                  <a href="tel:+919655655924" className="transition-colors hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:hover:text-cyan-300">
                    +91 9655655924
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col-reverse items-center justify-between gap-4 border-t border-slate-200/80 pt-6 text-center sm:flex-row sm:text-left dark:border-slate-800">
            <p className="text-sm text-slate-500 dark:text-slate-400">© 2026 Ramana A. All rights reserved.</p>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-soft transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
            >
              <ArrowUp className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App
