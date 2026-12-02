import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight, FaTimes, FaExpandAlt } from 'react-icons/fa'
import {
  SiNodedotjs, SiReact, SiPython, SiAmazonaws, SiMysql, SiPostgresql, SiAngular, SiDotnet,
  SiExpress, SiTypescript, SiElasticsearch, SiKibana, SiLogstash, SiWhatsapp, SiCplusplus
} from 'react-icons/si'
import { FaProjectDiagram } from 'react-icons/fa'

interface Project {
  title: string
  description: string
  image?: string
  techStack: string[]
  icons: { icon: React.ElementType; color: string }[]
  github?: string
  demo?: string
  featured: boolean
}

const projectsData: Project[] = [
  {
    title: "RMS – Resource Management System",
    description: "Enterprise platform for resource allocation, project staffing, rate cards, timesheets, onboarding, master data, and reporting. Built PostgreSQL stored procedures, API integrations, and NetSuite scheduler sync with logging and error handling.",
    image: "/my-portfolio/images/rms.svg",
    techStack: ["Angular", "ASP.NET Core", "PostgreSQL", "NetSuite"],
    icons: [
      { icon: SiAngular, color: "#DD0031" },
      { icon: SiDotnet, color: "#512BD4" },
      { icon: SiPostgresql, color: "#336791" },
    ],
    featured: true
  },
  {
    title: "SAS – Salary Appraisal System",
    description: "Salary appraisal application with Excel-based data upload, appraisal records, and salary revision calculations. Worked on letter preview, soft delete, and bulk export with job start/status/download flows.",
    image: "/my-portfolio/images/sas.svg",
    techStack: ["Angular", "ASP.NET Core", "PostgreSQL"],
    icons: [
      { icon: SiAngular, color: "#DD0031" },
      { icon: SiDotnet, color: "#512BD4" },
      { icon: SiPostgresql, color: "#336791" },
    ],
    featured: true
  },
  {
    title: "Visual Programming Platform (Scratch 3.0-Inspired)",
    description: "Web-based visual programming platform with block-to-code generation for Python and C++, event-driven real-time sync, and a live code preview and execution pipeline.",
    image: "/my-portfolio/images/visual-programming.svg",
    techStack: ["React.js", "Node.js", "Express.js", "SQL"],
    icons: [
      { icon: SiReact, color: "#61DAFB" },
      { icon: SiNodedotjs, color: "#68A063" },
      { icon: SiPython, color: "#3776AB" },
      { icon: SiCplusplus, color: "#00599C" },
    ],
    featured: true
  },
  {
    title: "Plode Web – IoT Automation Platform",
    description: "Full-stack app for real-time device control: device onboarding, byte/code generation, ROI-based detection, class-based training with block logic, and a dynamic rule engine that triggers actions on model output.",
    image: "/my-portfolio/images/plode-iot.svg",
    techStack: ["React.js", "Node.js", "Express.js"],
    icons: [
      { icon: SiReact, color: "#61DAFB" },
      { icon: SiNodedotjs, color: "#68A063" },
      { icon: SiExpress, color: "#ffffff" },
    ],
    featured: true
  },
  {
    title: "Advanced Email Validation System",
    description: "Multi-layer email validation with syntax checking, disposable-email detection, domain verification, and SMTP-level validation, optimized for real-time performance and accuracy.",
    image: "/my-portfolio/images/email-val1.png",
    techStack: ["React.js", "Node.js", "TypeScript", "MySQL"],
    icons: [
      { icon: SiReact, color: "#61DAFB" },
      { icon: SiNodedotjs, color: "#68A063" },
      { icon: SiTypescript, color: "#3178C6" },
      { icon: SiMysql, color: "#4479A1" },
    ],
    featured: true
  },
  {
    title: "Salon WhatsApp Chatbot",
    description: "WhatsApp chatbot for salon appointments, service enquiries, reminders, and customer support.",
    image: "/my-portfolio/images/whatsapp-bots.png",
    techStack: ["Python", "MySQL", "AWS", "WhatsApp API"],
    icons: [
      { icon: SiPython, color: "#3776AB" },
      { icon: SiMysql, color: "#4479A1" },
      { icon: SiAmazonaws, color: "#FF9900" },
      { icon: SiWhatsapp, color: "#25D366" },
    ],
    featured: false
  },
  {
    title: "ELK Logging & Monitoring",
    description: "ELK Stack integration for logging, monitoring, and analytics, alongside AWS S3, Lambda, and CloudWatch for storage, serverless execution, and alerts.",
    image: "/my-portfolio/images/elk-stack.png",
    techStack: ["Elasticsearch", "Logstash", "Kibana", "AWS"],
    icons: [
      { icon: SiElasticsearch, color: "#005571" },
      { icon: SiLogstash, color: "#FEC514" },
      { icon: SiKibana, color: "#E8478B" },
    ],
    featured: false
  }
]

const ProjectImage = ({ project, className = '' }: { project: Project; className?: string }) =>
  project.image ? (
    <img
      src={project.image}
      alt={project.title}
      draggable={false}
      className={`w-full h-full object-cover ${className}`}
      onError={(e) => {
        (e.target as HTMLImageElement).style.display = 'none'
      }}
    />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20">
      <FaProjectDiagram className="text-4xl text-accent/70" />
    </div>
  )

const ProjectLinks = ({ project, size = 'text-base' }: { project: Project; size?: string }) => (
  <div className="flex gap-3">
    {project.github && (
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${project.title} on GitHub`}
        className="text-text/80 hover:text-accent transition-colors"
      >
        <FaGithub className={size} />
      </a>
    )}
    {project.demo && (
      <a
        href={project.demo}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${project.title} live demo`}
        className="text-text/80 hover:text-accent transition-colors"
      >
        <FaExternalLinkAlt className={size} />
      </a>
    )}
  </div>
)

const ProjectCard = ({ project, onOpen }: { project: Project; onOpen: () => void }) => (
  <motion.div
    role="button"
    tabIndex={0}
    onClick={onOpen}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onOpen()
      }
    }}
    whileHover={{ y: -6 }}
    whileTap={{ scale: 0.98 }}
    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
    className="group relative h-full rounded-xl p-[1px] cursor-pointer select-none outline-none
      bg-accent/10 hover:bg-gradient-to-br hover:from-cyan-500 hover:via-purple-500 hover:to-pink-500
      focus-visible:bg-gradient-to-br focus-visible:from-cyan-500 focus-visible:via-purple-500 focus-visible:to-pink-500
      transition-shadow duration-300 hover:shadow-xl hover:shadow-purple-500/20"
  >
    <div className="flex flex-col h-full rounded-xl bg-[#111a2e] p-3">
      <div className="relative aspect-video mb-3 overflow-hidden rounded-lg bg-secondary/50 shrink-0">
        <ProjectImage project={project} className="transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[2px]
          opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent text-background text-xs font-semibold
            translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
          >
            <FaExpandAlt /> View details
          </span>
        </div>
      </div>

      <h3 title={project.title} className="text-sm font-bold text-textLight mb-1 leading-5 line-clamp-2 min-h-[2.5rem]
        group-hover:text-accent transition-colors duration-300"
      >
        {project.title}
      </h3>
      <p className="text-text/80 text-xs leading-4 mb-3 line-clamp-2 min-h-[2rem]">{project.description}</p>

      <div className="flex flex-wrap gap-1 mb-3">
        {project.techStack.map((tech) => (
          <span key={tech} className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-1">
        <div className="flex gap-1.5">
          {project.icons.map((tech, i) => (
            <tech.icon key={i} className="text-base" style={{ color: tech.color }} />
          ))}
        </div>
        <ProjectLinks project={project} />
      </div>
    </div>
  </motion.div>
)

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto no-scrollbar rounded-2xl
          bg-[#111a2e] border border-accent/20 shadow-2xl shadow-purple-500/20"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/80 text-textLight
            flex items-center justify-center hover:bg-accent hover:text-background transition-colors"
        >
          <FaTimes />
        </button>
        <div className="aspect-video bg-secondary/50">
          <ProjectImage project={project} />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-textLight mb-3">{project.title}</h3>
          <p className="text-text leading-relaxed mb-5">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.map((tech) => (
              <span key={tech} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent">
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              {project.icons.map((tech, i) => (
                <tech.icon key={i} className="text-2xl" style={{ color: tech.color }} />
              ))}
            </div>
            <ProjectLinks project={project} size="text-xl" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const Projects = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false })
  const [isDragging, setIsDragging] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [selected, setSelected] = useState<Project | null>(null)
  const [visibleCount, setVisibleCount] = useState(1)
  const [hasInteracted, setHasInteracted] = useState(false)

  const getStep = () => {
    const el = scrollRef.current
    const card = el?.querySelector<HTMLElement>('[data-card]')
    if (!el || !card) return 1
    const gap = parseFloat(getComputedStyle(card.parentElement!).columnGap) || 0
    return card.offsetWidth + gap
  }

  const updateState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanPrev(el.scrollLeft > 4)
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const step = getStep()
    const first = Math.round(el.scrollLeft / step)
    const count = Math.max(1, Math.floor((el.clientWidth + 8) / step))
    setVisibleCount(count)
    setActiveIndex(atEnd ? Math.max(0, projectsData.length - count) : first)
    if (el.scrollLeft > 4) setHasInteracted(true)
  }, [])

  useEffect(() => {
    updateState()
    window.addEventListener('resize', updateState)
    return () => window.removeEventListener('resize', updateState)
  }, [updateState])

  const scrollByPage = (dir: 1 | -1) => {
    setHasInteracted(true)
    const el = scrollRef.current
    if (!el) return
    const step = getStep()
    const perPage = Math.max(1, Math.floor((el.clientWidth + 1) / step))
    el.scrollBy({ left: dir * perPage * step, behavior: 'smooth' })
  }

  const scrollToIndex = (i: number) => {
    scrollRef.current?.scrollTo({ left: i * getStep(), behavior: 'smooth' })
  }

  // Mouse drag-to-scroll (touch devices already swipe natively)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !scrollRef.current) return
    drag.current = { active: true, startX: e.clientX, startLeft: scrollRef.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d.active || !scrollRef.current) return
    const dx = e.clientX - d.startX
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      setIsDragging(true)
    }
    if (d.moved) scrollRef.current.scrollLeft = d.startLeft - dx
  }
  const endDrag = () => {
    const d = drag.current
    if (!d.active) return
    d.active = false
    if (d.moved) {
      setIsDragging(false)
      // let snapping settle on the nearest card
      requestAnimationFrame(() => scrollToIndex(Math.round((scrollRef.current?.scrollLeft ?? 0) / getStep())))
    }
  }
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.stopPropagation()
      e.preventDefault()
      drag.current.moved = false
    }
  }

  const arrowClass = `hidden sm:flex absolute top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full
    bg-background/90 border border-accent/30 text-accent shadow-lg backdrop-blur-sm transition-all duration-300
    hover:bg-accent hover:text-background hover:scale-110 disabled:opacity-0 disabled:pointer-events-none`

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-textLight mb-4">Projects</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
          <p className="text-text/70 text-sm mt-4 flex items-center justify-center gap-2">
            <FaChevronLeft className="text-accent text-xs" />
            Scroll to see more · click a card for details
            <FaChevronRight className="text-accent text-xs" />
          </p>
        </motion.div>

        <div className="relative sm:px-14">
          <button onClick={() => scrollByPage(-1)} disabled={!canPrev} aria-label="Previous projects" className={`${arrowClass} left-0`}>
            <FaChevronLeft />
          </button>
          <button onClick={() => scrollByPage(1)} disabled={!canNext} aria-label="Next projects" className={`${arrowClass} right-0 ${!hasInteracted && canNext ? 'nudge-right ring-2 ring-accent/50' : ''}`}>
            <FaChevronRight />
          </button>

          <div className="relative">
          {/* Edge fades — appear only when more cards are hidden on that side */}
          <div className={`pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-10 z-10 bg-gradient-to-r from-background/80 to-transparent
            transition-opacity duration-300 ${canPrev ? 'opacity-100' : 'opacity-0'}`} />
          <div className={`pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-10 z-10 bg-gradient-to-l from-background/80 to-transparent
            transition-opacity duration-300 ${canNext ? 'opacity-100' : 'opacity-0'}`} />
          {/* Mobile swipe hint */}
          {!hasInteracted && canNext && (
            <div className="sm:hidden pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 z-20 nudge-right
              flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent text-background text-xs font-semibold shadow-lg"
            >
              Swipe <FaChevronRight />
            </div>
          )}
          <div
            ref={scrollRef}
            tabIndex={0}
            aria-label="Projects carousel"
            onScroll={updateState}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); scrollByPage(1) }
              if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByPage(-1) }
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerLeave={endDrag}
            onClickCapture={onClickCapture}
            className={`overflow-x-auto no-scrollbar outline-none py-4 -my-4
              ${isDragging ? 'cursor-grabbing' : 'snap-x snap-mandatory scroll-smooth sm:cursor-grab'}`}
          >
            <div className="flex gap-4 items-stretch py-2">
              {projectsData.map((project, index) => (
                <motion.div
                  key={project.title}
                  data-card
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: Math.min(index, 4) * 0.08 }}
                  className="snap-start shrink-0 basis-[78%] sm:basis-[43%] lg:basis-[29%] xl:basis-[22%]"
                >
                  <ProjectCard project={project} onOpen={() => setSelected(project)} />
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>

        {/* Position indicators */}
        <p className="text-center text-xs text-text/60 mt-6 mb-2">
          {visibleCount === 1
            ? `Project ${activeIndex + 1} of ${projectsData.length}`
            : `Showing ${activeIndex + 1}–${Math.min(activeIndex + visibleCount, projectsData.length)} of ${projectsData.length} projects`}
        </p>
        <div className="flex justify-center gap-2">
          {projectsData.map((project, i) => (
            <button
              key={project.title}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to ${project.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i >= activeIndex && i < activeIndex + visibleCount
                  ? 'w-6 bg-accent'
                  : 'w-2 bg-accent/30 hover:bg-accent/60'
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <motion.a
            href="https://github.com/AlexshamalanR"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-background
              hover:shadow-lg hover:shadow-accent/30 transition-shadow duration-300"
          >
            <FaGithub className="text-xl" />
            <span>View More Projects</span>
          </motion.a>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}

export default Projects
