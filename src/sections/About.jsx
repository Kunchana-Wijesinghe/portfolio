import { personalInfo, spokenLanguages } from '../data/portfolioData'
import { handleCvDownload, CV_URL, CV_FILENAME } from '../utils/cv'
import Reveal from '../components/Reveal'

export default function About() {

  const focusAreas = [
    {
      icon: 'bi-layers',
      title: 'Full-Stack & Integration',
      text: 'Building applications and connecting frontend and backend workflows across academic team projects.',
    },
    {
      icon: 'bi-shield-check',
      title: 'Quality & CI Pipelines',
      text: 'Leading test automation, baseline quality gates, and GitHub Actions workflows with Docker.',
    },
  ]

  return (
    <section id="about" className="py-16 sm:py-24 relative bg-section-alt border-t border-slate-800/80 overflow-hidden text-left">
      {/* Background Watermark */}
      <div className="section-watermark">ABOUT</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Section Header */}
        <Reveal className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>01 / About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-3 leading-relaxed">
            Background, engineering focus, and academic journey at SLIIT
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Biography, Details, Languages & Actions */}
          <Reveal delay={60} className="lg:col-span-6 glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/50 to-transparent pointer-events-none" aria-hidden="true" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.06),transparent_50%)] pointer-events-none" aria-hidden="true" />

            <div className="relative space-y-4 text-[#CBD5E1] text-sm sm:text-base leading-relaxed font-sans">
              <p>
                I&apos;m a third-year Computer Science undergraduate at SLIIT with academic project experience in full-stack development, distributed systems and cloud deployment. I enjoy building applications, connecting frontend and backend workflows, and solving integration problems with my team.
              </p>
              <p>
                My project work also includes leading a test automation and quality pipeline, integrating test suites into GitHub Actions, and working with Docker-based environments. I&apos;m seeking an internship where I can contribute, strengthen my engineering skills and learn from experienced developers.
              </p>
            </div>

            <div className="relative mt-6 pt-5 border-t border-slate-800/90 space-y-4">
              {/* Spoken Languages */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#CBD5E1]">
                <span className="font-mono text-[#38BDF8] text-[11px] uppercase tracking-wider font-semibold">Languages:</span>
                {spokenLanguages.map((lang, index) => (
                  <span key={lang.language} className="inline-flex items-center">
                    <span>{lang.language} ({lang.proficiency})</span>
                    {index < spokenLanguages.length - 1 && <span className="mx-2 text-slate-700">•</span>}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={CV_URL}
                  download={CV_FILENAME}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCvDownload}
                  className="btn-glass-action inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <i className="bi bi-download" />
                  <span>Download CV</span>
                </a>

                <a
                  href="#skills"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F172A]/80 border border-slate-700/70 text-[#F8FAFC] hover:border-[#38BDF8]/45 hover:bg-[#1E293B]/70 text-xs sm:text-sm font-medium transition-all cursor-pointer"
                >
                  <span>View Skills</span>
                  <i className="bi bi-arrow-right text-xs text-[#38BDF8]" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Personal Details + Focus Highlights Bento */}
          <Reveal delay={120} className="lg:col-span-6 flex flex-col gap-5">
            {/* 2-Card Engineering Focus Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {focusAreas.map((area) => (
                <div
                  key={area.title}
                  className="glass-card rounded-2xl p-5 flex flex-col justify-between group hover:-translate-y-0.5"
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#38BDF8]/15 to-[#818CF8]/15 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] mb-3.5">
                      <i className={`bi ${area.icon} text-base`} aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] mt-2 leading-relaxed">
                      {area.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Personal Details Card */}
            <div className="glass-card rounded-2xl p-5 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs sm:text-sm">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[#94A3B8] font-medium shrink-0">Name:</span>
                  <span className="font-semibold text-[#F8FAFC] truncate">{personalInfo.name}</span>
                </div>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[#94A3B8] font-medium shrink-0">University:</span>
                  <span className="font-semibold text-[#38BDF8]">SLIIT</span>
                </div>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[#94A3B8] font-medium shrink-0">Location:</span>
                  <span className="font-semibold text-[#F8FAFC]">{personalInfo.location}</span>
                </div>
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[#94A3B8] font-medium shrink-0">Email:</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-[#38BDF8] hover:text-[#7DD3FC] hover:underline font-mono text-xs break-all [overflow-wrap:anywhere] min-w-0 transition-colors"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Internship Readiness Highlight Box */}
            <div className="rounded-2xl p-5 bg-gradient-to-r from-[#38BDF8]/10 via-[#0F172A]/85 to-[#818CF8]/10 border border-[#38BDF8]/25 flex items-start gap-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse shrink-0 mt-1.5" />
              <div className="min-w-0">
                <div className="text-xs font-mono uppercase tracking-wider font-bold text-[#38BDF8]">
                  Internship Availability
                </div>
                <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1 leading-relaxed">
                  {personalInfo.status} — Software Engineering, Frontend, Backend, QA, or DevOps.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
