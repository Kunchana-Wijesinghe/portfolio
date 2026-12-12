import { useState, useEffect, useRef, useId, useCallback } from 'react'
import { projectsData, ongoingProjectsData } from '../data/portfolioData'

const FEATURED_ORDER = ['cinnamon-bistro', 'unistay', 'salon-sanaru']
const MORE_ORDER = ['facility-breach', 'distributed-payment']

export default function Projects({ onModalStateChange }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showAllMore, setShowAllMore] = useState(false)
  const [activeModalProject, setActiveModalProject] = useState(null)
  const [parentModalProject, setParentModalProject] = useState(null)
  const modalCloseBtnRef = useRef(null)
  const modalRef = useRef(null)
  const lastActiveElementRef = useRef(null)
  const modalTitleId = useId()

  const filterCategories = [
    { label: 'All', value: 'All' },
    { label: 'Web', value: 'Full-Stack & Web' },
    { label: 'Cloud & Microservices', value: 'Cloud & Microservices' },
    { label: 'QA & CI/CD', value: 'Quality & CI/CD' },
    { label: 'Games', value: 'Games & Interactive Systems' },
    { label: 'Distributed Systems', value: 'Distributed Systems' },
  ]

  const cardRoleLabels = {
    unistay: 'Group Leader & Full-Stack Developer',
    'salon-sanaru': 'Academic Team Contributor',
    'distributed-payment': 'Concurrency & Integration Contributor',
    'cinnamon-bistro': 'Group Leader | DevOps, QA & Integration',
    'cinnamon-pipeline': 'Group Leader | Code Quality & Metrics | CI Pipeline Lead',
    'facility-breach': 'Gameplay Interactions & Scene Integration Developer',
  }

  const cardDescriptions = {
    unistay:
      'Full-stack boarding management platform deployed with Railway and Netlify, streamlining room allocation, bookings, and student services.',
    'salon-sanaru':
      'Academic team salon management project organizing appointment booking, service allocations, and customer records.',
    'distributed-payment':
      'Distributed computing prototype demonstrating multi-node validation, concurrency control, and atomic transaction guarantees.',
    'cinnamon-bistro':
      'Multi-service restaurant management system supporting table reservations, order management, and administrative dining workflows.',
    'cinnamon-pipeline':
      'Automated multi-stage CI pipeline combining baseline linting, code coverage gates, browser testing, and smoke tests via GitHub Actions.',
    'facility-breach':
      '3D interactive game created in Unity 6 featuring physics-based door mechanisms, movable barricades, and player interaction arbitration.',
  }

  const cardTechnologies = {
    unistay: ['React', 'TypeScript', 'Spring Boot', 'MySQL'],
    'salon-sanaru': ['React', 'Java', 'Spring Boot', 'MySQL'],
    'distributed-payment': ['Go (Golang)', 'Git & GitHub', 'Concurrency & Multi-Threading', 'Atomic Transaction Logic'],
    'cinnamon-bistro': ['ASP.NET Core', 'C#', 'React', 'MySQL'],
    'cinnamon-pipeline': ['GitHub Actions', 'Docker', 'ESLint', 'Coverlet'],
    'facility-breach': ['Unity 6 Engine', 'C#', 'NavMesh Integration', 'Physics Interactions'],
  }

  // Filter projects by category (supports multiple categories & nested sub-projects)
  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter(
          (p) =>
            p.category === selectedCategory ||
            p.categories?.includes(selectedCategory) ||
            p.subProjects?.some((sub) => sub.category === selectedCategory)
        )

  // 1. Featured projects in explicit order: cinnamon-bistro -> unistay -> salon-sanaru
  const featuredOrdered = FEATURED_ORDER
    .map((id) => filteredProjects.find((p) => p.id === id))
    .filter(Boolean)
  const additionalFeatured = filteredProjects.filter(
    (p) => p.featured && !FEATURED_ORDER.includes(p.id)
  )
  const allFeatured = [...featuredOrdered, ...additionalFeatured]

  // 2. More projects in explicit order: facility-breach -> distributed-payment
  // Future projects default to this compact list unless explicitly featured
  const moreOrdered = MORE_ORDER
    .map((id) => filteredProjects.find((p) => p.id === id))
    .filter(Boolean)
  const additionalMore = filteredProjects.filter(
    (p) => !p.featured && !MORE_ORDER.includes(p.id) && !FEATURED_ORDER.includes(p.id)
  )
  const allMore = [...moreOrdered, ...additionalMore]

  // Only introduce Show More / Show Less when additional list exceeds 5 projects
  const displayedMore = allMore.length > 5 && !showAllMore ? allMore.slice(0, 5) : allMore

  // 3. Ongoing / In-Development projects (filtered by selectedCategory)
  const filteredOngoing =
    selectedCategory === 'All'
      ? ongoingProjectsData
      : ongoingProjectsData.filter(
          (p) => p.category === selectedCategory || p.categories?.includes(selectedCategory)
        )

  const handleOpenModal = (project, e) => {
    lastActiveElementRef.current = e?.currentTarget || document.activeElement
    setParentModalProject(null)
    setActiveModalProject(project)
    onModalStateChange?.(true)
  }

  const handleOpenSubProject = (sub) => {
    setParentModalProject(activeModalProject)
    setActiveModalProject(sub)
    if (modalRef.current) {
      modalRef.current.scrollTop = 0
    }
  }

  const handleBackToParentProject = () => {
    if (!parentModalProject) return
    setActiveModalProject(parentModalProject)
    setParentModalProject(null)
    if (modalRef.current) {
      modalRef.current.scrollTop = 0
    }
  }

  const handleCloseModal = useCallback(() => {
    setActiveModalProject(null)
    setParentModalProject(null)
    onModalStateChange?.(false)
    setTimeout(() => {
      if (lastActiveElementRef.current && typeof lastActiveElementRef.current.focus === 'function') {
        lastActiveElementRef.current.focus()
      }
    }, 50)
  }, [onModalStateChange])

  // Focus Trapping and Escape-to-Close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleCloseModal()
        return
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusableElements.length) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement?.focus()
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault()
            firstElement?.focus()
          }
        }
      }
    }

    if (activeModalProject) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
      setTimeout(() => {
        modalCloseBtnRef.current?.focus()
      }, 50)
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeModalProject, handleCloseModal])

  return (
    <section id="portfolio" className="py-24 sm:py-32 relative bg-section-alt border-t border-slate-800/80 overflow-hidden">
      {/* Background Watermark */}
      <div className="section-watermark">PROJECTS</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>05 / Selected Implementations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-4 leading-relaxed">
            Verified academic engineering projects, quality pipelines, and systems implementations
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 sm:mb-12">
          {filterCategories.map((cat) => (
            <button
              key={cat.label}
              type="button"
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-gradient-to-r from-[#38BDF8] to-[#818CF8] text-[#060B16] font-bold shadow-[0_0_20px_rgba(56,189,248,0.3)]'
                  : 'glass-card text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* FEATURED PROJECTS CARDS: 3 columns desktop, 2 tablet, 1 mobile */}
        {allFeatured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {allFeatured.map((project) => {
              const techs = cardTechnologies[project.id] || project.technologies.slice(0, 4)
              const remainingCount = project.technologies.length - techs.length

              return (
                <div
                  key={project.id}
                  className="glass-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group hover:-translate-y-1.5 relative h-full overflow-hidden"
                >
                  {/* Subtle Top Gradient Accent Line */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-[#818CF8]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                  {/* Card Top: Category Pill, Project Number, Title, Role, Description */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-0.5 rounded-full border border-[#38BDF8]/25">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Title */}
                    <h3 className="text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    {/* Concise, fully visible card-only role label */}
                    <p className="text-xs font-semibold text-[#7DD3FC] mt-1.5 leading-snug">
                      {cardRoleLabels[project.id] || project.role}
                    </p>

                    {/* Concise card description */}
                    <p className="text-sm text-[#CBD5E1] mt-3 leading-relaxed">
                      {cardDescriptions[project.id] || project.cardDescription}
                    </p>
                  </div>

                  {/* Card Bottom: Technology Tags & Action Links */}
                  <div className="pt-4 border-t border-slate-800/90 mt-5 space-y-3.5">
                    {/* Compact Technology Tags (up to 4 prioritized chips) */}
                    <div className="flex flex-wrap gap-1.5 min-h-[44px] items-start">
                      {techs.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800 text-[#CBD5E1] group-hover:border-slate-700 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                      {remainingCount > 0 && (
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800/60 text-[#94A3B8]">
                          +{remainingCount}
                        </span>
                      )}
                    </div>

                    {/* Action Links aligned horizontally */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => handleOpenModal(project, e)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC] group/btn transition-colors cursor-pointer py-1"
                      >
                        <span>View Details</span>
                        <i className="bi bi-arrow-right group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC] px-3 py-1.5 rounded-lg bg-[#060B16]/75 border border-slate-800 hover:border-[#38BDF8]/45 hover:bg-[#0F172A] transition-all"
                        aria-label={`GitHub repository for ${project.title}`}
                      >
                        <i className="bi bi-github project-github-icon text-base text-[#38BDF8]" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ONGOING PROJECT SECTION: Confidential / In-Progress Highlight */}
        {filteredOngoing.length > 0 && (
          <div className={allFeatured.length > 0 ? 'mt-12 sm:mt-14' : ''}>
            <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#818CF8] animate-pulse" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold">
                Ongoing Project
              </h3>
              <div className="h-px bg-slate-800/90 flex-1 ml-2" />
            </div>

            <div className="space-y-4">
              {filteredOngoing.map((project) => (
                <div
                  key={project.id}
                  className="glass-card rounded-2xl p-6 sm:p-7 relative group overflow-hidden"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] uppercase tracking-wider font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-0.5 rounded-full border border-[#38BDF8]/25">
                          {project.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest font-semibold px-2.5 py-0.5 rounded-full border border-[#818CF8]/35 bg-[#818CF8]/10 text-[#A5B4FC]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#818CF8] animate-pulse" />
                          {project.status}
                        </span>
                        <span className="text-xs font-semibold text-[#7DD3FC]">
                          · {project.role}
                        </span>
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                        {project.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed max-w-4xl">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800 text-[#CBD5E1]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Confidential / Coming Soon Status Pill */}
                    <div className="shrink-0 pt-1 md:pt-0">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-700/80 bg-[#060B16]/75 text-xs font-mono text-[#94A3B8]">
                        <i className="bi bi-lock text-[#818CF8]" aria-hidden="true" />
                        <span>Private · Details Coming Soon</span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* MORE PROJECTS SECTION: Compact Horizontal Rows */}
        {allMore.length > 0 && (
          <div className={allFeatured.length > 0 || filteredOngoing.length > 0 ? 'mt-12 sm:mt-14' : ''}>
            {/* Subtle "More Projects" Heading */}
            <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
              <h3 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold">
                More Projects
              </h3>
              <div className="h-px bg-slate-800/90 flex-1 ml-2" />
            </div>

            {/* Compact Rows Container */}
            <div className="divide-y divide-slate-800/90 rounded-2xl glass-card overflow-hidden">
              {displayedMore.map((project) => {
                const rowTechs = (cardTechnologies[project.id] || project.technologies).slice(0, 3)
                const rowRemaining = (cardTechnologies[project.id] || project.technologies).length - rowTechs.length

                return (
                  <div
                    key={project.id}
                    className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 sm:gap-6 hover:bg-white/[0.025] transition-colors group"
                  >
                    {/* Left/Middle: Title & Role, One-line summary */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h4
                          onClick={(e) => handleOpenModal(project, e)}
                          className="text-base sm:text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors cursor-pointer leading-snug"
                        >
                          {project.title}
                        </h4>
                        <span className="text-xs font-semibold text-[#7DD3FC]">
                          · {cardRoleLabels[project.id] || project.role}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
                        {cardDescriptions[project.id] || project.cardDescription}
                      </p>
                    </div>

                    {/* Right on Desktop / Stacked on Mobile: Tech Tags & Action Buttons */}
                    <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 sm:gap-4 w-full md:w-auto md:shrink-0 pt-2 md:pt-0">
                      {/* Up to 3 Technology Chips + N */}
                      <div className="flex flex-wrap gap-1.5 items-center">
                        {rowTechs.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800 text-[#CBD5E1]"
                          >
                            {t}
                          </span>
                        ))}
                        {rowRemaining > 0 && (
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800/60 text-[#94A3B8]">
                            +{rowRemaining}
                          </span>
                        )}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => handleOpenModal(project, e)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC] group/btn transition-colors cursor-pointer py-1"
                        >
                          <span>View Details</span>
                          <i className="bi bi-arrow-right text-xs group-hover/btn:translate-x-1 transition-transform" />
                        </button>

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-[#F8FAFC] px-3 py-1.5 rounded-lg bg-[#060B16]/75 border border-slate-800 hover:border-[#38BDF8]/45 hover:bg-[#0F172A] transition-all"
                          aria-label={`GitHub repository for ${project.title}`}
                        >
                          <i className="bi bi-github project-github-icon text-sm text-[#38BDF8]" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Show More / Show Less (Only rendered if more projects list exceeds 5) */}
            {allMore.length > 5 && (
              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllMore(!showAllMore)}
                  className="btn-glass-action inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer"
                >
                  <span>{showAllMore ? 'Show Less' : `Show More (${allMore.length - 5} more)`}</span>
                  <i className={`bi bi-chevron-${showAllMore ? 'up' : 'down'} text-xs`} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Empty State: Shown when a category filter has no matching projects */}
        {allFeatured.length === 0 && allMore.length === 0 && filteredOngoing.length === 0 && (
          <div className="py-16 text-center glass-card rounded-2xl p-8 border border-[#2A3B52] max-w-md mx-auto">
            <div className="w-12 h-12 rounded-xl bg-[#162338] text-[#67D4ED] border border-[#2A3B52] flex items-center justify-center text-2xl mx-auto mb-3 shadow-xs">
              <i className="bi bi-folder2-open" aria-hidden="true" />
            </div>
            <h4 className="text-base font-bold text-[#F1F5F9]">No projects in this category</h4>
            <p className="text-xs text-[#94A3B8] mt-1.5 mb-4 leading-relaxed">
              Try selecting a different filter above or return to view all projects.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="btn-glass-action inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full cursor-pointer"
            >
              <span>View All Projects</span>
            </button>
          </div>
        )}
      </div>

        {/* PROJECT DETAILS POPUP: Wide Landscape 2-Column Layout on Desktop */}
      {activeModalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={modalTitleId}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-150"
          onClick={handleCloseModal}
        >
          <div
            ref={modalRef}
            className="modal-surface rounded-2xl max-w-4xl lg:max-w-5xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-left text-[#F8FAFC]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              ref={modalCloseBtnRef}
              type="button"
              onClick={handleCloseModal}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8] cursor-pointer"
              aria-label="Close project details"
            >
              <i className="bi bi-x-lg text-lg" />
            </button>

            {/* Modal Header */}
            <div className="pr-10 mb-6 pb-4 border-b border-slate-800">
              {parentModalProject && (
                <button
                  type="button"
                  onClick={handleBackToParentProject}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#38BDF8] hover:text-[#7DD3FC] mb-3 transition-colors cursor-pointer"
                >
                  <i className="bi bi-arrow-left" />
                  <span>Back to {parentModalProject.title}</span>
                </button>
              )}
              <div className="flex items-center gap-2 mb-1.5">
                {parentModalProject && (
                  <span className="text-[11px] uppercase font-bold tracking-wider text-[#A5B4FC] bg-[#818CF8]/10 px-2.5 py-0.5 rounded-full border border-[#818CF8]/25">
                    Sub-Project
                  </span>
                )}
                <span className="text-[11px] uppercase font-bold tracking-wider text-[#38BDF8] bg-[#38BDF8]/10 px-2.5 py-0.5 rounded-full border border-[#38BDF8]/25">
                  {activeModalProject.category}
                </span>
              </div>
              <h3 id={modalTitleId} className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#F8FAFC] leading-tight">
                {activeModalProject.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                {activeModalProject.badge} • <span className="font-semibold text-[#F8FAFC]">{activeModalProject.role}</span>
              </p>
            </div>

            {/* Two-Column Landscape Organization on Desktop */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left Column (Overview, Architecture, Full Tech Inventory, Action Links) */}
              <div className="lg:col-span-5 min-w-0 flex flex-col justify-between space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-1.5 font-mono">
                    Project Overview
                  </h4>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {activeModalProject.detailedDescription}
                  </p>
                </div>

                {/* Architecture Blueprint */}
                {activeModalProject.architecture && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-1.5 font-mono">
                      Architecture
                    </h4>
                    <p className="font-mono text-xs text-[#7DD3FC] bg-[#060B16] p-2.5 rounded-lg border border-slate-800 leading-normal break-words">
                      {activeModalProject.architecture}
                    </p>
                  </div>
                )}

                {/* Complete Key Technologies Inventory */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-2 font-mono">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {activeModalProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#060B16]/85 text-[#F8FAFC] font-medium border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
                  <a
                    href={activeModalProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass-action inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <i className="bi bi-github project-github-icon text-base text-[#38BDF8]" aria-hidden="true" />
                    <span>View on GitHub</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2 rounded-full border border-slate-700 text-[#CBD5E1] hover:text-[#F8FAFC] text-xs sm:text-sm font-medium hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

              {/* Right Column (My Contributions & Scope Note) */}
              <div className="lg:col-span-7 min-w-0 space-y-5">
                {/* Verified Contributions */}
                {activeModalProject.contributions && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-2.5 font-mono">
                      My Contributions &amp; Implementation Details
                    </h4>
                    <ul className="space-y-2.5">
                      {activeModalProject.contributions.map((c, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                          <i className="bi bi-check2-circle text-[#38BDF8] shrink-0 mt-0.5 text-base" />
                          <span className="leading-relaxed text-[#CBD5E1]">{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Concise & Natural Project Scope Note */}
                {activeModalProject.note && (
                  <div className="p-3.5 rounded-xl bg-[#060B16] border border-slate-800 text-xs text-[#CBD5E1]">
                    <div className="font-bold flex items-center gap-1.5 mb-1 text-[#F8FAFC]">
                      <i className="bi bi-info-circle text-[#38BDF8]" />
                      <span>Context &amp; Scope</span>
                    </div>
                    <p className="leading-relaxed text-[#CBD5E1]">{activeModalProject.note}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Nested Sub-Projects Compact Card (Click "View Project" to open its full details) */}
            {activeModalProject.subProjects && activeModalProject.subProjects.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex items-center gap-2 mb-3.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
                  <h4 className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold">
                    Sub-Project
                  </h4>
                </div>

                <div className="space-y-3">
                  {activeModalProject.subProjects.map((sub) => {
                    const subTechs = (cardTechnologies[sub.id] || sub.technologies).slice(0, 4)
                    const subRemaining = sub.technologies.length - subTechs.length

                    return (
                      <div
                        key={sub.id}
                        className="rounded-xl bg-[#060B16]/70 border border-slate-800 hover:border-[#38BDF8]/40 p-4 sm:p-5 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 group"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] uppercase font-bold tracking-wider text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded-full border border-[#38BDF8]/25">
                              {sub.category}
                            </span>
                            <span className="text-xs font-semibold text-[#7DD3FC]">
                              {cardRoleLabels[sub.id] || sub.role}
                            </span>
                          </div>

                          <h5 className="text-base sm:text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                            {sub.title}
                          </h5>

                          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                            {sub.cardDescription || cardDescriptions[sub.id]}
                          </p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {subTechs.map((tech) => (
                              <span
                                key={tech}
                                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#0F172A]/90 border border-slate-800 text-[#CBD5E1]"
                              >
                                {tech}
                              </span>
                            ))}
                            {subRemaining > 0 && (
                              <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#0F172A]/90 border border-slate-800/60 text-[#94A3B8]">
                                +{subRemaining}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0">
                          <button
                            type="button"
                            onClick={() => handleOpenSubProject(sub)}
                            className="btn-glass-action inline-flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                          >
                            <span>View Project</span>
                            <i className="bi bi-arrow-right text-xs" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
