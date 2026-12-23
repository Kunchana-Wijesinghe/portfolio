import { useState, useEffect } from 'react'
import { personalInfo } from '../data/portfolioData'
import { handleCvDownload, CV_URL, CV_FILENAME } from '../utils/cv'
import profilePhoto from '../assets/kunchana-profile.jpeg'

export default function Hero() {
  const [interestIndex, setInterestIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    try {
      return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      return false
    }
  })

  const interests = personalInfo.internshipInterests

  // Detect reduced-motion preference changes
  useEffect(() => {
    try {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      const handleChange = (e) => {
        setPrefersReducedMotion(e.matches)
      }
      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    } catch {
      // Browser environment fallback
    }
  }, [])

  // Typing / Rotating effect for internship interests
  useEffect(() => {
    if (prefersReducedMotion) return

    const currentInterest = interests[interestIndex] || ''
    const typingSpeed = isDeleting ? 35 : 75
    const pauseTime = 1900

    let timer

    if (!isDeleting && displayedText === currentInterest) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime)
    } else if (isDeleting && displayedText === '') {
      timer = setTimeout(() => {
        setIsDeleting(false)
        setInterestIndex((prev) => (prev + 1) % interests.length)
      }, 250)
    } else {
      timer = setTimeout(() => {
        const nextChar = isDeleting
          ? currentInterest.substring(0, displayedText.length - 1)
          : currentInterest.substring(0, displayedText.length + 1)
        setDisplayedText(nextChar)
      }, typingSpeed)
    }

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, interestIndex, interests, prefersReducedMotion])

  const activeInterestText = prefersReducedMotion
    ? (interests[0] || 'Software Engineering')
    : displayedText

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 sm:pt-28 lg:pt-12 pb-16 lg:pb-16 flex items-center justify-center bg-section-main overflow-hidden w-full max-w-full text-left"
    >
      <div id="top" className="absolute top-0" />

      {/* Ambient Breathing Glow Orbs */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#38BDF8]/12 via-[#818CF8]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-orb" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-gradient-to-bl from-[#818CF8]/12 via-[#38BDF8]/08 to-transparent rounded-full blur-3xl pointer-events-none -z-10 animate-orb" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Left Column: Introductions, Typography & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 max-w-full min-w-0">

            {/* Compact Status Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-[0_4px_16px_rgba(2,6,23,0.4)] backdrop-blur-md max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
              </span>
              <span className="text-xs font-mono text-[#CBD5E1] font-medium tracking-wide leading-snug">
                {personalInfo.status}
              </span>
            </div>

            {/* Main Headline Block */}
            <div className="space-y-2.5 max-w-full">
              <p className="font-mono text-[#38BDF8] text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold">
                {personalInfo.role}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-[#F8FAFC] leading-[1.08] break-words">
                {personalInfo.name}
              </h1>

              {/* Dynamic Rotating Internship Interests with reserved layout space */}
              <div className="min-h-[2.25rem] sm:min-h-[2.5rem] flex items-center flex-wrap gap-x-2.5 gap-y-1 pt-0.5">
                <span
                  className="text-[#94A3B8] font-mono text-xs sm:text-sm uppercase tracking-wider font-medium select-none"
                  style={{ color: '#94A3B8' }}
                >
                  TARGETING:
                </span>
                <span
                  className="bg-gradient-to-r from-[#38BDF8] via-[#7DD3FC] to-[#818CF8] bg-clip-text text-transparent font-semibold text-base sm:text-xl tracking-tight inline-flex items-center min-w-0 sm:min-w-[280px]"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {activeInterestText}
                  {!prefersReducedMotion && (
                    <span
                      className="inline-block ml-0.5 text-[#38BDF8] font-mono animate-pulse"
                      style={{ color: '#38BDF8' }}
                      aria-hidden="true"
                    >
                      |
                    </span>
                  )}
                </span>
              </div>
            </div>

            {/* Concise Introduction */}
            <p className="text-[#CBD5E1] text-base sm:text-lg leading-relaxed max-w-xl font-normal font-sans">
              I’m a Computer Science undergraduate at <span className="text-[#F8FAFC] font-semibold">SLIIT</span>, building web applications and exploring software quality and cloud deployment through academic team projects.
            </p>

            {/* Main Action Buttons & Quieter Contact Link */}
            <div className="flex flex-wrap items-center gap-3 pt-1 w-full sm:w-auto">
              {/* Primary Action 1: View Projects */}
              <a
                href="#portfolio"
                className="btn-glass-action inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <span>View Projects</span>
                <i className="bi bi-arrow-down-short text-base" />
              </a>

              {/* Primary Action 2: Download CV */}
              <a
                href={CV_URL}
                download={CV_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCvDownload}
                className="btn-glass-action inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full font-semibold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                title="Download Official CV (PDF)"
              >
                <i className="bi bi-file-earmark-pdf text-sm" />
                <span>Download CV</span>
              </a>

              {/* Quieter Contact Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#CBD5E1] hover:text-[#38BDF8] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8] rounded-lg group"
              >
                <span>Contact</span>
                <i className="bi bi-arrow-up-right text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Compact Secondary Links Strip */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 pt-3.5 border-t border-slate-800/90 w-full text-xs text-[#CBD5E1]">
              <span className="font-mono text-[#94A3B8] text-[11px] uppercase tracking-wider">Connect:</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                aria-label="GitHub Profile"
              >
                <i className="bi bi-github text-sm" />
                <span>GitHub</span>
              </a>

              <span className="text-slate-700 select-none">•</span>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                aria-label="LinkedIn Profile"
              >
                <i className="bi bi-linkedin text-sm" />
                <span>LinkedIn</span>
              </a>

              <span className="text-slate-700 select-none">•</span>

              <span className="inline-flex items-center gap-1 text-[#94A3B8] font-mono text-[11px]">
                <i className="bi bi-geo-alt text-xs text-[#38BDF8]" />
                <span>{personalInfo.location}</span>
              </span>
            </div>

          </div>

          {/* Right Column: Portrait Showcase + Compact Snapshot Strip */}
          <div className="lg:col-span-5 w-full min-w-0 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[290px] sm:max-w-xs md:max-w-[330px] space-y-3">

              {/* Soft Ambient Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#38BDF8]/20 via-[#818CF8]/15 to-transparent rounded-[28px] blur-2xl opacity-75 pointer-events-none" />

              {/* Clean Framed Glass Card */}
              <div className="relative rounded-3xl p-2 bg-gradient-to-b from-[#0F172A]/90 to-[#060B16]/90 border border-slate-700/60 shadow-[0_24px_60px_-15px_rgba(2,6,23,0.9)] backdrop-blur-md">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/4] bg-[#060B16]">
                  <img
                    src={profilePhoto}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                  />

                  {/* Subtle bottom vignette to softly ground the photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B16]/75 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Compact Profile Snapshot Card */}
              <div className="relative glass-card rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#F8FAFC]">Profile Snapshot</span>
                  <span className="font-mono text-[11px] text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded-full border border-[#38BDF8]/25">
                    SLIIT · Year 3
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['React', 'Spring Boot', 'ASP.NET Core', 'Docker'].map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#060B16]/75 border border-slate-800 text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
