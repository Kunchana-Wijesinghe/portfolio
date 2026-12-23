import { useState, useEffect } from 'react'
import { personalInfo } from '../data/portfolioData'
import { handleCvDownload, CV_URL, CV_FILENAME } from '../utils/cv'
import profilePhoto from '../assets/kunchana-profile.jpeg'

const NAV_LINKS = [
  { name: 'About', href: '#about', id: 'about', icon: 'bi-person' },
  { name: 'Capabilities', href: '#capabilities', id: 'capabilities', icon: 'bi-lightning-charge' },
  { name: 'Skills', href: '#skills', id: 'skills', icon: 'bi-stars' },
  { name: 'Resume', href: '#resume', id: 'resume', icon: 'bi-mortarboard' },
  { name: 'Projects', href: '#portfolio', id: 'portfolio', icon: 'bi-grid-1x2' },
  { name: 'Certifications', href: '#certifications', id: 'certifications', icon: 'bi-patch-check' },
  { name: 'Contact', href: '#contact', id: 'contact', icon: 'bi-envelope' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      // Active section detection with scroll position offset
      const scrollPosition = window.scrollY + 160
      let current = ''

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = link.href
            break
          }
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* DESKTOP LEFT SIDEBAR (lg+) */}
      <aside
        className="hidden lg:flex fixed top-0 left-0 bottom-0 w-[290px] xl:w-[310px] p-4 z-40 flex-col bg-[#060B16]/60 border-r border-slate-800/50 backdrop-blur-sm"
        aria-label="Desktop Sidebar Navigation"
      >
        <div className="h-full rounded-2xl floating-glass-nav p-5 flex flex-col justify-between gap-4 overflow-y-auto">
          {/* Top: Profile + Social Row + Navigation */}
          <div className="space-y-4">
            {/* Profile Header */}
            <a
              href="#hero"
              className="flex items-center gap-3 pb-4 border-b border-slate-800/90 group focus:outline-none rounded-xl"
              aria-label="Kunchana Wijesinghe Home"
            >
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#38BDF8] via-[#818CF8] to-[#0F172A] p-[1.5px] shadow-[0_0_14px_rgba(56,189,248,0.22)] shrink-0">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#060B16] flex items-center justify-center">
                  {!imgFailed ? (
                    <img
                      src={profilePhoto}
                      alt={personalInfo.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <span className="font-mono font-extrabold text-sm text-[#38BDF8]">
                      {personalInfo.initials}
                    </span>
                  )}
                </div>
              </div>

              <div className="min-w-0">
                <p className="font-bold text-[#F8FAFC] text-base leading-tight group-hover:text-[#38BDF8] transition-colors truncate">
                  {personalInfo.name}
                </p>
                <p className="text-[11px] font-mono text-[#94A3B8] mt-1 leading-snug">
                  CS Undergraduate · SLIIT
                </p>
              </div>
            </a>

            {/* Quick Social Links */}
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800/90">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="w-9 h-9 rounded-xl bg-[#0F172A]/90 border border-slate-700/80 hover:border-[#38BDF8]/60 hover:bg-[#1E293B] text-[#E2E8F0] hover:text-[#38BDF8] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
              >
                <i className="bi bi-github sidebar-social-icon text-base" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="w-9 h-9 rounded-xl bg-[#0F172A]/90 border border-slate-700/80 hover:border-[#38BDF8]/60 hover:bg-[#1E293B] text-[#E2E8F0] hover:text-[#38BDF8] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
              >
                <i className="bi bi-linkedin sidebar-social-icon text-base" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                aria-label="Contact Section"
                title="Contact"
                className="w-9 h-9 rounded-xl bg-[#0F172A]/90 border border-slate-700/80 hover:border-[#38BDF8]/60 hover:bg-[#1E293B] text-[#E2E8F0] hover:text-[#38BDF8] flex items-center justify-center transition-all hover:-translate-y-0.5 shadow-xs"
              >
                <i className="bi bi-envelope sidebar-social-icon text-base" aria-hidden="true" />
              </a>
            </div>

            {/* Vertical Section Links */}
            <nav className="flex flex-col gap-1" aria-label="Main Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all duration-150 border ${
                      isActive
                        ? 'text-[#38BDF8] bg-gradient-to-r from-[#38BDF8]/15 to-[#818CF8]/10 border-[#38BDF8]/30 font-semibold shadow-xs'
                        : 'text-[#CBD5E1] hover:text-[#F8FAFC] hover:bg-white/[0.04] hover:translate-x-0.5 border-transparent font-medium'
                    }`}
                  >
                    <i className={`bi ${link.icon} sidebar-icon text-base shrink-0`} aria-hidden="true" />
                    <span>{link.name}</span>
                  </a>
                )
              })}
            </nav>
          </div>

          {/* Bottom: Download CV + Location */}
          <div className="pt-4 border-t border-slate-800/90 space-y-3">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCvDownload}
              className="btn-glass-action w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold rounded-xl hover:scale-[1.01] active:scale-[0.98] cursor-pointer"
              title="Download Official CV (PDF)"
            >
              <i className="bi bi-file-earmark-pdf text-sm" />
              <span>Download CV</span>
            </a>

            <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] px-1">
              <span>{personalInfo.location}</span>
              <span className="inline-flex items-center gap-1.5 text-[#10B981]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                Ready
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE & TABLET TOPBAR (< lg) */}
      <header className="lg:hidden fixed top-3 sm:top-4 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none flex justify-center w-full max-w-full">
        <div
          className={`pointer-events-auto w-full max-w-5xl min-w-0 transition-all duration-300 rounded-2xl floating-glass-nav px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2.5 ${
            scrolled
              ? 'bg-[rgba(6,11,22,0.92)] shadow-[0_16px_40px_-10px_rgba(2,6,23,0.85)] border-slate-700/60'
              : 'bg-[rgba(10,17,32,0.78)] border-slate-800/80'
          }`}
        >
          {/* Brand / Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none rounded-full min-w-0 flex-1"
            aria-label="Kunchana Wijesinghe Home"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-[#38BDF8] via-[#818CF8] to-[#0F172A] p-[1.5px] shadow-[0_0_12px_rgba(56,189,248,0.22)] shrink-0">
              <div className="w-full h-full bg-[#060B16] rounded-full flex items-center justify-center">
                <span className="font-extrabold text-[11px] tracking-wider bg-gradient-to-r from-[#38BDF8] to-[#818CF8] bg-clip-text text-transparent">
                  {personalInfo.initials}
                </span>
              </div>
            </div>
            <span className="font-bold text-[#F8FAFC] text-sm tracking-tight group-hover:text-[#38BDF8] transition-colors leading-tight truncate">
              {personalInfo.name}
            </span>
          </a>

          {/* Mobile & Tablet menu toggle */}
          <div className="flex shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              className="p-1.5 rounded-lg bg-[#0F172A]/85 border border-slate-700/80 text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#38BDF8]/40 focus:outline-none focus:ring-1 focus:ring-[#38BDF8] cursor-pointer transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
              aria-label="Toggle Navigation Menu"
            >
              <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'} text-xl leading-none`} />
            </button>
          </div>
        </div>

        {/* Mobile & Tablet menu dropdown */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-menu"
            className="pointer-events-auto absolute top-16 left-3 right-3 sm:left-6 sm:right-6 max-h-[calc(100vh-5.5rem)] overflow-y-auto bg-[rgba(10,17,32,0.96)] border border-slate-700/70 backdrop-blur-2xl rounded-2xl p-3 space-y-1 shadow-2xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                    isActive
                      ? 'text-[#38BDF8] bg-gradient-to-r from-[#38BDF8]/15 to-[#818CF8]/10 font-semibold'
                      : 'text-[#CBD5E1] hover:bg-white/5 hover:text-[#F8FAFC] font-medium'
                  }`}
                >
                  <i className={`bi ${link.icon} text-base text-[#38BDF8]/85`} />
                  <span>{link.name}</span>
                </a>
              )
            })}
            <div className="pt-2 border-t border-slate-800">
              <a
                href={CV_URL}
                download={CV_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  setMobileMenuOpen(false)
                  handleCvDownload(e)
                }}
                className="btn-glass-action w-full text-center py-2.5 text-xs font-semibold rounded-full flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <i className="bi bi-file-earmark-pdf" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
