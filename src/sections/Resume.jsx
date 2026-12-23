import { useState } from 'react'
import sliitLogo from '../assets/sliit-logo.svg'
import richmondLogo from '../assets/richmond-logo.png'
import Reveal from '../components/Reveal'

export default function Resume() {
  const [isCourseworkOpen, setIsCourseworkOpen] = useState(false)

  const courseworkGroups = [
    {
      title: 'Software & Programming',
      modules: [
        'Programming Methodology',
        'Programming Paradigms',
        'Software Engineering',
        'Advanced Software Engineering',
        'Object-Oriented Analysis and Design',
        'Case Study Project',
      ],
    },
    {
      title: 'Algorithms & Computing',
      modules: [
        'Computational Thinking',
        'Data Structures and Algorithms',
        'Design and Analysis of Algorithms',
        'Distributed Systems',
        'Parallel Computing',
      ],
    },
    {
      title: 'Systems & Data',
      modules: [
        'Database Management Systems',
        'Operating Systems',
        'Computer Networks',
        'Computer Organisation and Architecture',
        'Digital Electronics',
      ],
    },
    {
      title: 'Intelligent & Interactive Systems',
      modules: [
        'Intelligent Systems',
        'Graphics and Visualization',
        'Human Computer Interaction',
      ],
    },
    {
      title: 'Mathematics',
      modules: [
        'Discrete Mathematics',
        'Engineering Mathematics I',
        'Engineering Mathematics II',
        'Probability and Statistics',
      ],
    },
    {
      title: 'Professional Development',
      modules: [
        'Professional Skills',
        'English for Academic Purposes',
      ],
    },
  ]

  const leadershipEntries = [
    {
      id: 'prefect',
      title: 'Richmond College Prefect Board',
      organization: 'Richmond College, Galle',
      duration: '7 Years',
      description: 'Supported school discipline, student assemblies and event coordination.',
    },
    {
      id: 'it-club',
      title: 'IT Club Executive Board Member',
      organization: 'Richmond College, Galle',
      duration: '5 Years',
      description: 'Supported technical exhibitions, IT workshops and student learning activities.',
    },
    {
      id: 'band',
      title: 'Senior Western Brass Band',
      organization: 'Richmond College, Galle',
      duration: '3 Years',
      description: 'Represented the college at school ceremonies and external events.',
    },
    {
      id: 'inventors',
      title: 'New Inventors Club Member',
      organization: 'Richmond College, Galle',
      duration: '2 Years',
      description: 'Collaborated on projects and exhibits for school exhibitions.',
    },
    {
      id: 'scout',
      title: 'College Scout Troop',
      organization: 'Richmond College, Galle',
      duration: '1 Year',
      description: 'Participated in scouting, teamwork and outdoor activities.',
    },
  ]

  return (
    <section id="resume" className="py-16 sm:py-24 relative bg-section-main border-t border-slate-800/80 overflow-hidden text-left">
      {/* Background Watermark */}
      <div className="section-watermark">RESUME</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#38BDF8] tracking-widest uppercase mb-3 px-3.5 py-1 rounded-full bg-[#0F172A]/80 border border-slate-700/70 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]" />
            <span>04 / Education &amp; Leadership</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
            Resume &amp; Leadership
          </h2>
          <p className="text-sm sm:text-base text-[#CBD5E1] max-w-2xl mx-auto mt-4 leading-relaxed">
            Education, academic coursework and leadership activities.
          </p>
        </Reveal>

        {/* Band 1: Education (Top) */}
        <div>
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800/90 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-[#38BDF8] flex items-center justify-center text-lg border border-slate-800 shadow-xs">
              <i className="bi bi-mortarboard resume-header-icon" />
            </div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">
              Education
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* 1. SLIIT Undergraduate Education (Side-by-side on desktop, slightly wider for coursework) */}
            <div className="lg:col-span-7">
              <div className="glass-card rounded-2xl p-6 sm:p-7 hover:-translate-y-0.5">
                <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-[#F8FAFC] leading-snug">
                      BSc (Hons) in Computer Science
                    </h4>
                    <p className="text-sm font-semibold text-[#38BDF8] mt-1">
                      Sri Lanka Institute of Information Technology (SLIIT) <span className="text-[#94A3B8] font-normal">• Malabe, Sri Lanka</span>
                    </p>
                  </div>

                  <div className="bg-white/95 px-2.5 py-1 rounded-lg shrink-0 shadow-xs">
                    <img src={sliitLogo} alt="SLIIT" className="h-6 w-auto object-contain" />
                  </div>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25">
                    2024–Present · Year 3, Semester 1
                  </span>
                </div>

                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  Academic focus: Software Engineering, Algorithms, Databases, Distributed Systems and Parallel Computing.
                </p>

                {/* Collapsible Coursework Disclosure */}
                <details
                  open={isCourseworkOpen}
                  onToggle={(e) => setIsCourseworkOpen(e.currentTarget.open)}
                  className="group/coursework mt-4 pt-3.5 border-t border-slate-800/90"
                >
                  <summary className="flex items-center gap-2 cursor-pointer text-xs font-mono font-semibold text-[#38BDF8] hover:text-[#7DD3FC] select-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8] rounded py-1 list-none transition-colors">
                    <i className={`bi bi-chevron-right text-xs transition-transform duration-200 ${isCourseworkOpen ? 'rotate-90' : ''}`} />
                    <span>{isCourseworkOpen ? 'Hide coursework' : 'View all coursework'}</span>
                  </summary>

                  <div className="mt-3.5 space-y-3.5 pt-2 text-left">
                    <span className="text-xs font-mono font-bold text-[#F8FAFC] uppercase tracking-wider block">
                      Academic Coursework
                    </span>
                    <div className="space-y-3">
                      {courseworkGroups.map((group) => (
                        <div key={group.title} className="space-y-1">
                          <span className="text-[11px] font-mono font-semibold text-[#38BDF8] block">
                            {group.title}
                          </span>
                          <p className="text-xs text-[#CBD5E1] leading-relaxed">
                            {group.modules.join(' • ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              </div>
            </div>

            {/* 2. Richmond College Education (Side-by-side, top-aligned without stretching) */}
            <div className="lg:col-span-5">
              <div className="glass-card rounded-2xl p-6 sm:p-7 hover:-translate-y-0.5">
                <div className="flex items-start justify-between flex-wrap gap-3 mb-2">
                  <div>
                    <h4 className="text-lg font-bold text-[#F8FAFC] leading-snug">
                      Primary &amp; Secondary Education
                    </h4>
                    <p className="text-sm font-semibold text-[#38BDF8] mt-1">
                      Richmond College, Galle
                    </p>
                  </div>

                  <div className="bg-white/95 px-2.5 py-1 rounded-lg shrink-0 shadow-xs">
                    <img src={richmondLogo} alt="Richmond College" className="h-7 w-auto object-contain" />
                  </div>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center px-3 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/25">
                    2010–2023
                  </span>
                </div>

                <ul className="text-xs sm:text-sm text-[#CBD5E1] space-y-1.5 pt-3 border-t border-slate-800/90">
                  <li className="flex items-start gap-2">
                    <span className="text-[#38BDF8] shrink-0">•</span>
                    <span>G.C.E. Advanced Level — Physical Science Stream</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#38BDF8] shrink-0">•</span>
                    <span>G.C.E. Ordinary Level — 9 A passes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Band 2: Leadership & Activities (Below) */}
        <div className="mt-14 sm:mt-16">
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800/90 mb-8">
            <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-[#38BDF8] flex items-center justify-center text-lg border border-slate-800 shadow-xs">
              <i className="bi bi-award resume-header-icon" />
            </div>
            <h3 className="text-xl font-bold text-[#F8FAFC]">
              Leadership &amp; Activities
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-6 items-stretch">
            {leadershipEntries.map((item, idx) => (
              <Reveal
                key={item.id}
                delay={(idx % 3) * 60}
                className={`glass-card rounded-2xl p-6 hover:-translate-y-0.5 flex flex-col justify-between group ${
                  idx < 3
                    ? 'xl:col-span-2'
                    : idx === 4
                    ? 'md:col-span-2 xl:col-span-3'
                    : 'xl:col-span-3'
                }`}
              >
                <div>
                  <h4 className="text-base sm:text-lg font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-snug">
                    {item.title}
                  </h4>

                  {item.duration && (
                    <div className="mt-2.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#818CF8]/10 text-[#A5B4FC] border border-[#818CF8]/25">
                        {item.duration}
                      </span>
                    </div>
                  )}

                  <p className={`text-xs sm:text-sm font-semibold text-[#38BDF8] ${item.duration ? 'mt-2.5' : 'mt-2'} mb-3`}>
                    {item.organization}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
