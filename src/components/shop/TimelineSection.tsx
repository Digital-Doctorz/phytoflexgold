"use client"

const phases = [
  {
    week: "1",
    label: "Week 1-2",
    color: "border-secondary text-secondary",
    title: "Phase 1: Molecular Desensitization",
    desc: "Initial reduction in systemic inflammatory markers. The 94% bio-available formula begins modulating NF-kB and COX-2 pathways within 48 hours of first dose.",
    side: "left",
    action: "Take 25ml twice daily after lunch and dinner",
  },
  {
    week: "4",
    label: "Week 4-6",
    color: "border-primary text-primary",
    title: "Phase 2: Restoration",
    desc: "Noticeable improvements in morning stiffness and daily mobility. Boswellia Serrata and Nirgundi bio-actives reach therapeutic saturation levels.",
    side: "right",
    action: "Continue consistent daily dosage",
  },
  {
    week: "12",
    label: "Week 12+",
    color: "border-white text-white",
    title: "Phase 3: Optimization",
    desc: "Full physiological stabilization and peak vitality. All 10 key biomarkers reach optimal ranges for sustained joint, nerve, and muscle health.",
    side: "left",
    action: "Maintain protocol for long-term results",
  },
]

export function TimelineSection() {
  return (
    <section className="py-16 md:py-32 relative overflow-hidden scroll-mt-20" id="timeline" aria-labelledby="timeline-heading">
      <div className="max-w-3xl mx-auto px-margin-mobile md:px-gutter-md relative">
        <div className="text-center mb-12 md:mb-24">
          <h2
            id="timeline-heading"
            className="text-2xl sm:text-headline-lg font-bold mb-4 text-balance"
          >
            The Recovery Cycle <span className="text-secondary">Timeline</span>
          </h2>
          <p className="text-body-md sm:text-body-lg text-on-surface-variant max-w-xl mx-auto">
            A 12-week clinical protocol for systemic mobility restoration. Follow this evidence-based timeline for optimal results.
          </p>
        </div>
        <div className="space-y-12 md:space-y-24 relative" role="list">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-1 bg-gradient-to-b from-primary-container to-secondary opacity-30 rounded-full" aria-hidden="true"></div>
          {phases.map((phase) => (
            <div key={phase.week} className="flex items-center group" role="listitem">
              {phase.side === "left" && (
                <div className="hidden md:block w-1/2 pr-12 text-right">
                  <h3 className={`font-bold text-2xl ${phase.color} mb-2`}>
                    {phase.label}
                  </h3>
                  <p className="text-on-surface-variant">{phase.desc}</p>
                </div>
              )}
              <div
                className={`relative z-10 w-12 h-12 shrink-0 rounded-full bg-background border-4 ${phase.color} flex items-center justify-center font-bold group-hover:scale-110 transition-transform`}
                aria-hidden="true"
              >
                {phase.week}
              </div>
              <div className="flex-1 min-w-0 pl-4 sm:pl-6 md:pl-12 md:w-1/2">
                <div className="bg-surface-container-low/70 border border-outline-variant/15 hover:border-primary-container/30 transition-colors rounded-xl p-4 sm:p-5 shadow-md backdrop-blur-sm">
                  <h3 className={`font-bold text-base sm:text-xl ${phase.color} mb-1.5 md:hidden`}>
                    {phase.label}
                  </h3>
                  <p className="text-base sm:text-headline-md font-bold text-white leading-snug">{phase.title}</p>
                  {phase.side === "right" && (
                    <p className="hidden md:block text-on-surface-variant text-sm sm:text-base mt-2 leading-relaxed">{phase.desc}</p>
                  )}
                  <p className="text-body-sm sm:text-body-md text-on-surface-variant mt-2 md:hidden leading-relaxed">{phase.desc}</p>
                  <div className="mt-3 pt-2.5 border-t border-white/5 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <p className="text-secondary text-xs sm:text-body-sm font-semibold">{phase.action}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}