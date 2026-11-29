export function ComparisonTable() {
  const rows = [
    { feature: "Extraction Method", us: "Supercritical CO2", them: "Chemical Solvents" },
    { feature: "Bio-Availability", us: "94% Absorption", them: "12-15% Absorption" },
    { feature: "HPLC Purity", us: "98.2% Verified", them: "Unverified" },
    { feature: "Clinical Dosage", us: "Therapeutic Potency (25ml 2x daily)", them: "Sub-Therapeutic" },
    { feature: "Synthetic Fillers", us: "0% Artificial", them: "High (Silica/Starch)" },
    { feature: "Botanical Extracts", us: "12 High-Altitude Extracts", them: "2-3 Generic Extracts" },
    { feature: "Absorption Time", us: "Within 20 Minutes", them: "2-4 Hours" },
    { feature: "Certifications", us: "GMP, ISO 9001, FDA, AYUSH, FSSAI", them: "Basic Compliance" },
  ]

  return (
    <section className="py-20 md:py-32 max-w-container-max mx-auto px-margin-mobile md:px-gutter-md scroll-mt-20" aria-labelledby="comparison-heading">
      <h2
        id="comparison-heading"
        className="text-2xl sm:text-headline-lg font-bold text-center mb-6 sm:mb-16 text-balance"
      >
        The <span className="text-secondary">Biological Advantage</span>
      </h2>
      <p className="text-body-md sm:text-body-lg text-on-surface-variant text-center mb-8 sm:mb-12 max-w-2xl mx-auto">
        See how PhytoFlex Gold compares to generic joint supplements across every critical metric.
      </p>
      <div className="flex sm:hidden justify-center mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
          Swipe horizontally to compare →
        </span>
      </div>
      <div className="bg-surface-container-low/60 rounded-2xl border border-outline-variant/20 p-2 sm:p-6 shadow-xl backdrop-blur-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse min-w-[520px]" role="table">
            <caption className="sr-only">
              Comparison between PhytoFlex Gold and generic joint supplements
            </caption>
            <thead>
              <tr className="border-b border-outline-variant/30">
                <th scope="col" className="py-3.5 sm:py-5 px-3 sm:px-4 text-base sm:text-headline-md font-extrabold text-white">Feature</th>
                <th scope="col" className="py-3.5 sm:py-5 px-3 sm:px-4 text-base sm:text-headline-md font-extrabold text-primary-container bg-primary-container/10 rounded-t-xl">
                  PhytoFlex Gold
                </th>
                <th scope="col" className="py-3.5 sm:py-5 px-3 sm:px-4 text-base sm:text-headline-md font-bold text-on-surface-variant">Generic Supplement</th>
              </tr>
            </thead>
            <tbody className="text-body-sm sm:text-body-md">
              {rows.map((row, idx) => (
                <tr key={row.feature} className={`border-b border-outline-variant/10 hover:bg-surface-container/50 transition-colors ${idx % 2 === 0 ? "bg-surface/30" : ""}`}>
                  <th scope="row" className="py-3.5 sm:py-4 px-3 sm:px-4 font-bold align-middle text-on-surface text-xs sm:text-sm">{row.feature}</th>
                  <td className="py-3.5 sm:py-4 px-3 sm:px-4 align-middle bg-primary-container/5 font-semibold text-xs sm:text-sm text-white">
                    <span className="flex items-center gap-1.5">
                      <span className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-black shrink-0" aria-hidden="true">&#10003;</span>
                      {row.us}
                    </span>
                  </td>
                  <td className="py-3.5 sm:py-4 px-3 sm:px-4 text-on-surface-variant/80 align-middle text-xs sm:text-sm">{row.them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
