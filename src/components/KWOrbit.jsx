import { useState, useEffect, useRef } from 'react'
import profilePhoto from '../assets/kunchana-profile.jpeg'
import { personalInfo } from '../data/portfolioData'
import { handleCvDownload, CV_URL, CV_FILENAME } from '../utils/cv'

export default function KWOrbit({ isHidden, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [isTabVisible, setIsTabVisible] = useState(true)
  const [imgFailed, setImgFailed] = useState(false)

  const triggerButtonRef = useRef(null)
  const panelRef = useRef(null)
  const firstActionRef = useRef(null)

  // Tab visibility detection to pause animations when tab is in background
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])

  const handleOpenPanel = () => {
    setIsMinimized(false)
    setIsOpen(true)
  }

  const handleClosePanel = () => {
    setIsOpen(false)
    setTimeout(() => {
      triggerButtonRef.current?.focus()
    }, 50)
  }

  // Handle Escape key and focus trapping when open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return

      if (e.key === 'Escape') {
        e.preventDefault()
        handleClosePanel()
        return
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusableElements = panelRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusableElements[0]
        const last = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last?.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first?.focus()
          }
        }
      }
    }

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      // Focus first action upon opening
      setTimeout(() => {
        firstActionRef.current?.focus()
      }, 50)
    }

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  const handleAction = (target) => {
    setIsOpen(false)
    if (typeof onNavigate === 'function') {
      onNavigate(target)
    } else {
      if (target.startsWith('#')) {
        const el = document.querySelector(target)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.open(target, '_blank', 'noopener,noreferrer')
      }
    }
  }

  // If intro or modal is open, completely hide companion
  if (isHidden) return null

  // If user minimized the companion
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-40">
        <button
          type="button"
          onClick={() => setIsMinimized(false)}
          className="px-3 py-1.5 rounded-full bg-[#0F172A]/90 border border-slate-700/80 hover:border-[#38BDF8]/50 text-xs font-mono text-[#CBD5E1] hover:text-[#38BDF8] shadow-lg backdrop-blur-md transition-all flex items-center gap-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
          aria-label="Reopen Explore with Kunchana portfolio navigator"
        >
          <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
          <span>KW Orbit</span>
        </button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      {/* Tooltip on Hover / Focus */}
      {!isOpen && isHovered && (
        <div
          role="tooltip"
          className="mb-2 px-3 py-1 rounded-full bg-[#0F172A]/95 border border-[#38BDF8]/30 text-xs font-mono text-[#CBD5E1] shadow-xl backdrop-blur-md animate-in fade-in duration-150 pointer-events-none"
        >
          Need a quick tour?
        </div>
      )}

      {/* Floating Companion Orb Trigger */}
      <button
        ref={triggerButtonRef}
        type="button"
        onClick={() => (isOpen ? handleClosePanel() : handleOpenPanel())}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="Explore with Kunchana: Open portfolio navigator"
        className={`relative w-13 h-13 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#38BDF8] shadow-2xl ${
          isTabVisible ? 'animate-orbit-float' : ''
        } ${isOpen ? 'ring-2 ring-[#38BDF8] scale-105' : 'hover:scale-105'}`}
      >
        {/* Subtle Orbiting Dots Ring */}
        <div className={`absolute -inset-2 pointer-events-none ${isTabVisible ? 'animate-orbit-spin' : ''}`}>
          <div className="w-2 h-2 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] absolute top-0 left-1/2 -translate-x-1/2" />
        </div>
        <div className={`absolute -inset-2.5 pointer-events-none ${isTabVisible ? 'animate-orbit-spin-reverse' : ''}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#818CF8] shadow-[0_0_6px_#818CF8] absolute bottom-0 left-1/2 -translate-x-1/2" />
        </div>

        {/* Central Orb Surface: Profile Photo with Cyan Border & Glow */}
        <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#060B16] via-[#0F172A] to-[#1E293B] border-2 border-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.35)] p-0.5 flex items-center justify-center overflow-hidden">
          <div className="w-full h-full rounded-full bg-[#060B16] overflow-hidden flex items-center justify-center">
            {!imgFailed ? (
              <img
                src={profilePhoto}
                alt={personalInfo?.name || 'Kunchana Wijesinghe'}
                className="w-full h-full object-cover object-top"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <span className="font-mono font-extrabold text-xs tracking-wider text-[#38BDF8]">
                KW
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Compact Navigation Panel Dialog */}
      {isOpen && (
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="false"
          aria-label="Explore with Kunchana Portfolio Navigator"
          className="absolute bottom-16 right-0 w-[min(18rem,calc(100vw-2rem))] sm:w-80 rounded-2xl bg-[#0F172A]/95 border border-slate-700/80 p-4 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-2 duration-200 text-left"
        >
          {/* Panel Header */}
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8] shadow-[0_0_6px_#38BDF8]" />
              <div>
                <h3 className="text-sm font-bold text-[#F8FAFC] tracking-tight leading-none">
                  Explore with Kunchana
                </h3>
                <p className="text-[10px] font-mono text-[#94A3B8] mt-0.5">
                  Portfolio Navigator
                </p>
              </div>
            </div>

            {/* Actions: Minimize & Close */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  setIsMinimized(true)
                }}
                className="p-1 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/10 text-xs transition-colors"
                title="Minimize navigator"
                aria-label="Minimize navigator"
              >
                <i className="bi bi-dash-lg" />
              </button>
              <button
                type="button"
                onClick={handleClosePanel}
                className="p-1 rounded-md text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/10 text-xs transition-colors"
                title="Close navigator (Escape)"
                aria-label="Close navigator"
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div className="space-y-1.5">
            <button
              ref={firstActionRef}
              type="button"
              onClick={() => handleAction('#portfolio')}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#060B16]/70 hover:bg-[#060B16] border border-slate-800 hover:border-[#38BDF8]/40 text-left transition-all group cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-[#38BDF8] border border-slate-800 flex items-center justify-center text-xs group-hover:border-[#38BDF8]/50 transition-colors">
                  <i className="bi bi-folder-check" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    Explore Projects
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">5 verified implementations</div>
                </div>
              </div>
              <i className="bi bi-chevron-right text-xs text-[#94A3B8] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all" />
            </button>

            <button
              type="button"
              onClick={() => handleAction('#skills')}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#060B16]/70 hover:bg-[#060B16] border border-slate-800 hover:border-[#38BDF8]/40 text-left transition-all group cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-[#38BDF8] border border-slate-800 flex items-center justify-center text-xs group-hover:border-[#38BDF8]/50 transition-colors">
                  <i className="bi bi-code-slash" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    View Skills
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">11 categorized disciplines</div>
                </div>
              </div>
              <i className="bi bi-chevron-right text-xs text-[#94A3B8] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all" />
            </button>

            <a
              href={CV_URL}
              download={CV_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                setIsOpen(false)
                handleCvDownload(e)
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#060B16]/70 hover:bg-[#060B16] border border-slate-800 hover:border-[#38BDF8]/40 text-left transition-all group cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-[#38BDF8] border border-slate-800 flex items-center justify-center text-xs group-hover:border-[#38BDF8]/50 transition-colors">
                  <i className="bi bi-file-earmark-pdf" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    Download CV
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">Official resume PDF</div>
                </div>
              </div>
              <i className="bi bi-box-arrow-up-right text-xs text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors" />
            </a>

            <button
              type="button"
              onClick={() => handleAction('#contact')}
              className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#060B16]/70 hover:bg-[#060B16] border border-slate-800 hover:border-[#38BDF8]/40 text-left transition-all group cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#0F172A] text-[#38BDF8] border border-slate-800 flex items-center justify-center text-xs group-hover:border-[#38BDF8]/50 transition-colors">
                  <i className="bi bi-envelope" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    Contact Kunchana
                  </div>
                  <div className="text-[10px] text-[#94A3B8]">Email, LinkedIn, WhatsApp</div>
                </div>
              </div>
              <i className="bi bi-chevron-right text-xs text-[#94A3B8] group-hover:text-[#38BDF8] group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
