import { motion } from 'framer-motion'
import { BriefcaseBusiness, CalendarDays, CheckCircle2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ProjectCard } from '../data/portfolio'

type ProjectDetailsDialogProps = {
  project: ProjectCard
  onClose: () => void
}

function ProjectDetailsDialog({ project, onClose }: ProjectDetailsDialogProps) {
  const contentRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current()
        return
      }

      if (event.key === 'Tab' && contentRef.current) {
        const focusableElements = contentRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )
        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (event.shiftKey && (document.activeElement === firstElement || document.activeElement === contentRef.current)) {
          event.preventDefault()
          lastElement?.focus()
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault()
          firstElement?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    contentRef.current?.focus()

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <motion.div
        ref={contentRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        tabIndex={-1}
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="project-details-content rounded-[28px] border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 sm:p-8"
      >
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">Project Details</p>
            <h2 id="project-details-title" className="mt-3 text-2xl font-black leading-tight text-slate-900 dark:text-white sm:text-3xl">
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-cyan-300 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600 dark:text-slate-300">
          {project.details?.duration ? (
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
              {project.details.duration}
            </span>
          ) : null}
          {project.details?.type ? (
            <span className="inline-flex items-center gap-2">
              <BriefcaseBusiness className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
              {project.details.type}
            </span>
          ) : null}
        </div>

        <section className="mt-7 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-800 dark:text-slate-100">Overview</h3>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>
        </section>

        <section className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-800 dark:text-slate-100">Implementation Details</h3>
          <ul className="mt-4 space-y-4">
            {project.details?.responsibilities.map((responsibility) => (
              <li key={responsibility} className="flex gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-300" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-slate-800 dark:text-slate-100">Technologies</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span key={technology} className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1.5 text-xs font-medium text-slate-700 dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-slate-200">
                {technology}
              </span>
            ))}
          </div>
        </section>
      </motion.div>
    </motion.div>
  )
}

export default ProjectDetailsDialog