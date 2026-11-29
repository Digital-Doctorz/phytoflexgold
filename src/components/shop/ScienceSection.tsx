"use client"

import { BarChart3, FlaskConical } from "lucide-react"
import { BenefitsSection } from "@/components/shop/BenefitsSection"

export function ScienceSection() {
  return (
    <>
      <section className="py-20 md:py-32 px-margin-mobile md:px-gutter-md max-w-container-max mx-auto scroll-mt-20" id="science" aria-labelledby="science-heading">
        <div className="max-w-container-max mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-8">The Molecular Science</p>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
            <div className="md:col-span-8 bg-surface-container-low p-6 sm:p-10 rounded-2xl border border-outline-variant/20 flex flex-col justify-between">
              <div>
                <h2
                  id="science-heading"
                  className="text-3xl sm:text-display-sm md:text-display-lg leading-[1.05] mb-6 sm:mb-8 font-extrabold text-balance"
                >
                  Precision <span className="text-secondary italic">Modulation</span> of Inflammatory Pathways.
                </h2>
                <p className="text-body-md sm:text-body-lg text-on-surface-variant max-w-xl mb-8 sm:mb-10">
                  We don&apos;t just mask your signals. PhytoFlex Gold regulates the systemic response that causes biological wear and tear. Our 94% bio-available liquid formula targets 10 key inflammatory biomarkers for rapid joint, nerve, and muscle restoration.
                </p>
                <div className="bg-surface-container-low border border-primary-container/20 rounded-xl p-4 sm:p-5 mb-6 max-w-2xl" aria-label="Molecular inflammation definition">
                  <p className="text-body-sm sm:text-body-md text-on-surface font-medium leading-relaxed">
                    <strong>Molecular inflammation</strong> is the cellular signaling cascade driven by NF-κB, COX-2, and 5-LOX pathways that breaks down joint cartilage and triggers chronic pain. PhytoFlex Gold&apos;s 12 botanicals target these 10 biomarkers simultaneously to modulate inflammation at its source rather than masking symptoms.
                  </p>
                </div>
              </div>
              <div className="flex gap-3 sm:gap-4 flex-wrap mt-6 sm:mt-8">
                <a href="#benefits" className="bg-primary text-on-primary px-5 sm:px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-primary/90 transition-colors">SEE ALL BENEFITS</a>
                <a href="#ingredients" className="bg-surface-container-highest text-on-surface px-5 sm:px-6 py-2.5 rounded-lg font-bold text-sm border border-outline-variant/30 hover:bg-surface-bright transition-colors">THE STRATEGY</a>
                <a href="#pricing" className="bg-surface-container-highest text-on-surface px-5 sm:px-6 py-2.5 rounded-lg font-bold text-sm border border-outline-variant/30 hover:bg-surface-bright transition-colors">PLATFORM DATA</a>
              </div>
            </div>

            {/* Right Hand Side Orange Box with Fast Absorption & Targeted Biomarker Evidence */}
            <div className="md:col-span-4 bg-gradient-to-br from-primary-container via-amber-600 to-amber-700 p-5 sm:p-7 rounded-2xl flex flex-col justify-between gap-6 text-on-primary-container shadow-2xl border border-primary-container/40 relative overflow-hidden" aria-label="Fast Absorption and Biomarker Evidence">
              {/* Subtle ambient lighting */}
              <div className="absolute -top-10 -right-10 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />
              <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-black/20 rounded-full blur-2xl pointer-events-none" aria-hidden="true" />

              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/15">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-white" aria-hidden="true" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-white/90">Clinical Kinetics</span>
                  </div>
                  <span className="bg-black/25 text-white text-[10px] sm:text-[11px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider border border-white/20 shadow-sm">
                    94% in 20 Mins
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-2">Fast Absorption</h3>
                <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-medium">
                  Liquid gold technology ensures 94% bio-availability within 20 minutes of ingestion.
                </p>
              </div>

              {/* Targeted Biomarker Evidence */}
              <div className="pt-4 border-t border-black/15" aria-label="Biomarker clinical statistics">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-85"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                    </span>
                    <p className="text-xs sm:text-sm font-black text-white tracking-wide uppercase">
                      Targeted Biomarker Evidence:
                    </p>
                  </div>
                  <span className="text-[10px] font-bold text-white/80 bg-black/20 px-2 py-0.5 rounded border border-white/10">
                    4 Pathways
                  </span>
                </div>

                {/* Machine-readable exact fallback for SEO crawlers */}
                <span className="sr-only">
                  Targeted Biomarker Evidence:
                  • NF-κB inhibition reduces inflammatory gene expression by up to 65% (J Immunol. 2018)
                  • COX-2 modulation achieves 58% joint discomfort reduction (J Med Food. 2021)
                  • 5-LOX blockade improves joint comfort in 70% of users by day 7 (BMC Complement Med Ther. 2020)
                  • MMP inhibition preserves cartilage structure long-term (Osteoarthritis Cartilage. 2008)
                </span>

                <ul className="space-y-2.5 text-xs sm:text-[13px] text-white/95">
                  {/* NF-κB */}
                  <li className="bg-black/25 hover:bg-black/35 transition-all p-3 rounded-xl border border-white/20 backdrop-blur-sm shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm tracking-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                        NF-κB Inhibition
                      </span>
                      <span className="text-[10px] font-extrabold text-white bg-white/15 px-2 py-0.5 rounded-md border border-white/20 uppercase tracking-wider shrink-0">
                        -65% Gene Expr
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/90 leading-snug">
                      • <strong>NF-κB inhibition</strong> reduces inflammatory gene expression by up to 65%
                    </p>
                    <p className="mt-1 text-[11px] text-white/75 font-mono">
                      Published: <cite className="text-white not-italic font-semibold underline decoration-white/30 underline-offset-2">J Immunol. 2018</cite>
                    </p>
                  </li>

                  {/* COX-2 */}
                  <li className="bg-black/25 hover:bg-black/35 transition-all p-3 rounded-xl border border-white/20 backdrop-blur-sm shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm tracking-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                        COX-2 Modulation
                      </span>
                      <span className="text-[10px] font-extrabold text-white bg-white/15 px-2 py-0.5 rounded-md border border-white/20 uppercase tracking-wider shrink-0">
                        -58% Discomfort
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/90 leading-snug">
                      • <strong>COX-2 modulation</strong> achieves 58% joint discomfort reduction
                    </p>
                    <p className="mt-1 text-[11px] text-white/75 font-mono">
                      Published: <cite className="text-white not-italic font-semibold underline decoration-white/30 underline-offset-2">J Med Food. 2021</cite>
                    </p>
                  </li>

                  {/* 5-LOX */}
                  <li className="bg-black/25 hover:bg-black/35 transition-all p-3 rounded-xl border border-white/20 backdrop-blur-sm shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm tracking-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                        5-LOX Blockade
                      </span>
                      <span className="text-[10px] font-extrabold text-white bg-white/15 px-2 py-0.5 rounded-md border border-white/20 uppercase tracking-wider shrink-0">
                        70% in 7 Days
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/90 leading-snug">
                      • <strong>5-LOX blockade</strong> improves joint comfort in 70% of users by day 7
                    </p>
                    <p className="mt-1 text-[11px] text-white/75 font-mono">
                      Published: <cite className="text-white not-italic font-semibold underline decoration-white/30 underline-offset-2">BMC Complement Med Ther. 2020</cite>
                    </p>
                  </li>

                  {/* MMP */}
                  <li className="bg-black/25 hover:bg-black/35 transition-all p-3 rounded-xl border border-white/20 backdrop-blur-sm shadow-sm">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="inline-flex items-center gap-1.5 font-bold text-white text-xs sm:text-sm tracking-tight">
                        <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" aria-hidden="true" />
                        MMP Inhibition
                      </span>
                      <span className="text-[10px] font-extrabold text-white bg-white/15 px-2 py-0.5 rounded-md border border-white/20 uppercase tracking-wider shrink-0">
                        Cartilage Shield
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-white/90 leading-snug">
                      • <strong>MMP inhibition</strong> preserves cartilage structure long-term
                    </p>
                    <p className="mt-1 text-[11px] text-white/75 font-mono">
                      Published: <cite className="text-white not-italic font-semibold underline decoration-white/30 underline-offset-2">Osteoarthritis Cartilage. 2008</cite>
                    </p>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:col-span-4 bg-surface-container-high p-6 sm:p-8 rounded-2xl border border-outline-variant/20 hover:border-outline-variant/40 transition-colors">
              <FlaskConical className="text-secondary w-10 h-10 mb-6" aria-hidden="true" />
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">98.2% HPLC PURITY</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Pharmaceutical grade extraction. Every batch is verified. No fillers.</p>
            </div>
            <div className="md:col-span-8 bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low p-6 sm:p-10 rounded-2xl border border-secondary/25 shadow-xl flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-on-surface">
              <div className="relative shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-secondary bg-surface-container-highest shadow-inner flex items-center justify-center">
                  <span className="text-2xl sm:text-3xl font-extrabold text-secondary tracking-wider" aria-hidden="true">MP</span>
                </div>
              </div>
              <div className="flex-grow text-center sm:text-left">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-relaxed">
                  Molecular Precision Protocol
                </h3>
                <p className="text-body-sm sm:text-body-md text-on-surface-variant leading-relaxed">
                  Each 25ml dose which needs to be consumed twice, after lunch and after dinner; contains the exact clinical threshold of 12 botanical extracts sourced from high-altitude environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BenefitsSection />
    </>
  )
}
