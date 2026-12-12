import { personalInfo, spokenLanguages } from '../data/portfolioData'
import { handleCvDownload, CV_URL, CV_FILENAME } from '../utils/cv'

export default function About() {

  return (
    <section id="about" className="py-24 sm:py-32 relative bg-section-alt border-t border-slate-800/80 overflow-hidden text-left">
      {/* Background Watermark */}
      <div className="section-watermark">ABOUT</div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Section Header */}
        <div className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>01 / About</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            About Me
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-4 leading-relaxed">
            Background, engineering focus, and academic journey at SLIIT
          </p>
        </div>

        <div className="glass-card p-6 sm:p-10 lg:p-12 rounded-3xl relative overflow-hidden">
          {/* Subtle Top Gradient Hairline & Inner Corner Glow */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/50 to-transparent pointer-events-none" aria-hidden="true" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(56,189,248,0.06),transparent_50%)] pointer-events-none" aria-hidden="true" />

          {/* 1. Biography Paragraphs */}
          <div className="max-w-[80ch] space-y-4 text-[#CBD5E1] text-sm sm:text-base leading-relaxed font-sans">
            <p>
              I&apos;m a third-year Computer Science undergraduate at SLIIT with academic project experience in full-stack development, distributed systems and cloud deployment. I enjoy building applications, connecting frontend and backend workflows, and solving integration problems with my team.
            </p>
            <p>
              My project work also includes leading a test automation and quality pipeline, integrating test suites into GitHub Actions, and working with Docker-based environments. I&apos;m seeking an internship where I can contribute, strengthen my engineering skills and learn from experienced developers.
            </p>
          </div>

          {/* 3. Personal Details (Compact 2-col grid desktop / 1-col mobile) */}
          <div className="mt-8 pt-6 border-t border-slate-800/90">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3.5 max-w-3xl text-xs sm:text-sm">
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span className="text-[#94A3B8] font-medium shrink-0">Name:</span>
                <span className="font-semibold text-[#F8FAFC]">{personalInfo.name}</span>
              </div>
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span className="text-[#94A3B8] font-medium shrink-0">University:</span>
                <span className="font-semibold text-[#38BDF8]">SLIIT</span>
              </div>
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span className="text-[#94A3B8] font-medium shrink-0">Location:</span>
                <span className="font-semibold text-[#F8FAFC]">{personalInfo.location}</span>
              </div>
              <div className="flex items-baseline gap-2.5 min-w-0">
                <span className="text-[#94A3B8] font-medium shrink-0">Email:</span>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-[#38BDF8] hover:text-[#7DD3FC] hover:underline font-mono text-xs sm:text-sm break-all [overflow-wrap:anywhere] min-w-0 transition-colors"
                >
                  {personalInfo.email}
                </a>
              </div>
            </div>
          </div>

          {/* 4. Spoken Languages */}
          <div className="mt-6 pt-5 border-t border-slate-800/90">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#CBD5E1]">
              <span className="font-mono text-[#38BDF8] text-[11px] uppercase tracking-wider font-semibold">Languages:</span>
              {spokenLanguages.map((lang, index) => (
                <span key={lang.language} className="inline-flex items-center">
                  <span>{lang.language} ({lang.proficiency})</span>
                  {index < spokenLanguages.length - 1 && <span className="mx-2 text-slate-700">•</span>}
                </span>
              ))}
            </div>
          </div>

          {/* 5. Action Buttons at Bottom */}
          <div className="mt-8 pt-6 border-t border-slate-800/90 flex flex-wrap items-center gap-3">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCvDownload}
              className="btn-glass-action inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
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
      </div>
    </section>
  )
}
