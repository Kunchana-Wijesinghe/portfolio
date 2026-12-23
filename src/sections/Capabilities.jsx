import Reveal from '../components/Reveal'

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
    <section id="capabilities" className="py-16 sm:py-24 relative bg-section-main border-t border-slate-800/80 overflow-hidden text-left">
      {/* Background Watermark */}
      <div className="section-watermark">CAPABILITIES</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>02 / Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Technical Capabilities
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-3 leading-relaxed">
            Applied competencies and engineering domains developed across university coursework and verified projects
          </p>
        </Reveal>

        {/* Bento Card Grid (Zero empty slots: 3+2 on xl, 2+2+1 full-span on md) */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 sm:gap-6">
          {capabilities.map((capability, idx) => (
            <Reveal
              key={capability.id}
              delay={(idx % 3) * 70}
              className={`glass-card rounded-2xl p-6 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden ${
                idx < 3
                  ? 'xl:col-span-2'
                  : idx === 4
                  ? 'md:col-span-2 xl:col-span-3'
                  : 'xl:col-span-3'
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8]/60 to-[#818CF8]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />
              <div>
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#38BDF8]/15 to-[#818CF8]/15 border border-[#38BDF8]/30 group-hover:border-[#38BDF8]/60 flex items-center justify-center mb-4 transition-colors shadow-xs">
                  <i className={`bi ${capability.icon} capability-icon text-lg`} />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors tracking-tight">
                  {capability.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed mt-2">
                  {capability.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
