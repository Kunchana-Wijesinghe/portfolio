export default function Capabilities() {
  const capabilities = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: 'bi-window-fullscreen',
      description: 'Build responsive interfaces and connect user workflows to backend APIs.',
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: 'bi-server',
      description: 'Develop REST APIs and integrate application logic with databases.',
    },
    {
      id: 'quality',
      title: 'Quality & Test Automation',
      icon: 'bi-shield-check',
      description: 'Integrate test suites, code quality checks and coverage reporting into CI pipelines.',
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps',
      icon: 'bi-cloud-arrow-up',
      description: 'Work with containerised applications, deployment workflows and cloud environments.',
    },
    {
      id: 'databases',
      title: 'Databases & Distributed Systems',
      icon: 'bi-database',
      description: 'Work with relational data and explore reliable transactions across distributed services.',
    },
  ]

  return (
    <section id="capabilities" className="py-24 sm:py-32 relative bg-section-main border-t border-slate-800/80 overflow-hidden text-left">
      {/* Background Watermark */}
      <div className="section-watermark">CAPABILITIES</div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>02 / Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Technical Capabilities
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-4 leading-relaxed">
            Applied competencies and engineering domains developed across university coursework and verified projects
          </p>
        </div>

        {/* Vertically Stacked Continuous List */}
        <div className="divide-y divide-slate-800/80 border-y border-slate-800/80">
          {capabilities.map((capability) => (
            <div
              key={capability.id}
              className="py-5 sm:py-6 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-8 items-center hover:bg-white/[0.025] transition-colors duration-200 group"
            >
              {/* Left on Desktop: Title & Icon */}
              <div className="md:col-span-5 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#0F172A] border border-slate-800 group-hover:border-[#38BDF8]/40 flex items-center justify-center shrink-0 transition-colors shadow-xs">
                  <i className={`bi ${capability.icon} capability-icon text-base`} />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors tracking-tight">
                  {capability.title}
                </h3>
              </div>

              {/* Right on Desktop / Below on Mobile: Description */}
              <div className="md:col-span-7">
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
