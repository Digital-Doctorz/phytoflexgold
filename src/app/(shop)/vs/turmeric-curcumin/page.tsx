import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL, buildBreadcrumbSchema, buildFAQSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "PhytoFlex Gold vs Turmeric/Curcumin: Which Is Better for Joints?",
  description:
    "Compare PhytoFlex Gold's 12-botanical formula with curcumin supplements. See why isolated curcumin falls short vs. full-spectrum botanical synergy with 94% absorption.",
  alternates: {
    canonical: `${SITE_URL}/vs/turmeric-curcumin`,
  },
  openGraph: {
    title: "PhytoFlex Gold vs Turmeric/Curcumin: Which Is Better for Joints?",
    description:
      "Isolated curcumin vs 12-botanical synergy. Compare absorption, clinical dosing, and inflammatory pathway coverage.",
    url: `${SITE_URL}/vs/turmeric-curcumin`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "PhytoFlex Gold vs Turmeric Curcumin Comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhytoFlex Gold vs Turmeric/Curcumin: Which Is Better for Joints?",
    description: "Compare isolated curcumin vs 12-botanical synergy. Clinical dosing, absorption, pathway coverage.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

const faqs = [
  {
    question: "Isn't curcumin the main anti-inflammatory in turmeric? Why do I need 11 other botanicals?",
    answer: "Curcumin is powerful but incomplete. It primarily inhibits NF-κB and COX-2. It doesn't significantly block 5-LOX (leukotriene pathway) or MMPs (cartilage breakdown). PhytoFlex Gold adds Boswellia for 5-LOX, Rosehip for cartilage GOPO, Hadjod for bone healing, and Fenugreek to boost curcumin's bioavailability 2000% via piperine-like action — creating full-spectrum pathway coverage.",
  },
  {
    question: "What about curcumin with piperine (black pepper) or liposomal curcumin?",
    answer: "Piperine increases curcumin absorption ~2000% but inhibits drug-metabolizing enzymes (CYP3A4), causing medication interactions. Liposomal curcumin reaches 60-80% absorption but is expensive and unstable. PhytoFlex Gold's liquid matrix achieves 94% absorption for ALL 12 botanicals simultaneously — no piperine needed, no interactions, stable delivery.",
  },
  {
    question: "How much curcumin is in PhytoFlex Gold vs standalone supplements?",
    answer: "Standalone curcumin supplements typically provide 500-1000mg curcumin per dose. PhytoFlex Gold delivers a clinically relevant curcumin dose within its 25ml serving, PLUS 11 other botanicals at therapeutic levels. The synergy means lower individual doses achieve greater combined effect than high-dose isolated curcumin.",
  },
  {
    question: "Can I just take turmeric powder with black pepper instead?",
    answer: "Turmeric powder is only ~3% curcumin by weight. You'd need ~15g turmeric + piperine daily to match clinical doses — impractical and causes digestive distress. Curcumin in powder is poorly absorbed. PhytoFlex Gold uses supercritical CO₂ extraction for 98.2% purity, delivered in liquid for 94% absorption — not achievable with kitchen spices.",
  },
  {
    question: "Why does PhytoFlex Gold cost more than generic curcumin?",
    answer: "You're not paying for curcumin alone. You're paying for: 12 high-altitude botanicals, supercritical CO₂ extraction (no solvents), 98.2% HPLC verification, 94% bio-available liquid matrix, therapeutic dosing of ALL ingredients, GMP/ISO/FDA/AYUSH/FSSAI certifications, and a 12-week clinical protocol. Generic curcumin lacks most of these.",
  },
]

export default function TurmericComparisonPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Comparisons", url: `${SITE_URL}/vs` },
    { name: "PhytoFlex Gold vs Turmeric/Curcumin", url: `${SITE_URL}/vs/turmeric-curcumin` },
  ])

  const faqSchema = buildFAQSchema(faqs)

  const comparisonData = [
    {
      feature: "Formula Type",
      phytoflex: "12-botanical full-spectrum synergy",
      turmeric: "Isolated curcumin or turmeric powder",
    },
    {
      feature: "Inflammatory Pathways Covered",
      phytoflex: "NF-κB, COX-2, 5-LOX, MMP, TNF-α, PGE2",
      turmeric: "NF-κB, COX-2 only (curcumin)",
    },
    {
      feature: "Bio-Availability",
      phytoflex: "94% (liquid matrix, all botanicals)",
      turmeric: "2-5% (powder), 20-40% (capsule), 60-80% (liposomal)",
    },
    {
      feature: "Absorption Enhancers",
      phytoflex: "Fenugreek (natural bioavailability catalyst), liquid delivery",
      turmeric: "Piperine (CYP3A4 inhibitor, drug interactions), liposomes",
    },
    {
      feature: "Cartilage Support",
      phytoflex: "Rosehip GOPO, Hadjod bone healing, Boswellia MMP inhibition",
      turmeric: "Minimal direct cartilage support",
    },
    {
      feature: "Nerve & Muscle Support",
      phytoflex: "Malkangni neuro-signaling, Nirgundi muscle relaxant, Ashwagandha cortisol",
      turmeric: "None",
    },
    {
      feature: "Extraction Method",
      phytoflex: "Supercritical CO₂ (solvent-free, 98.2% purity)",
      turmeric: "Often chemical solvents (hexane, acetone) or ethanol",
    },
    {
      feature: "HPLC Purity Verification",
      phytoflex: "98.2% — every batch tested",
      turmeric: "Rarely verified; often 65-80% curcuminoids",
    },
    {
      feature: "Clinical Dosing",
      phytoflex: "Therapeutic levels of all 12 botanicals in 25ml 2x daily",
      turmeric: "Often sub-therapeutic; 500mg curcumin vs 1000-2000mg clinical",
    },
    {
      feature: "Certifications",
      phytoflex: "GMP, ISO 9001, FDA Registered, AYUSH, FSSAI",
      turmeric: "Basic GMP (varies widely)",
    },
    {
      feature: "Drug Interactions",
      phytoflex: "None (no piperine, no CYP inhibition)",
      turmeric: "High risk with piperine (CYP3A4 inhibition)",
    },
    {
      feature: "Monthly Cost",
      phytoflex: "Rs. 2,100 (complete protocol)",
      turmeric: "Rs. 1,000-3,000 (curcumin only, often needs stacking)",
    },
  ]

  return (
    <main className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter-md py-16 sm:py-20">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/vs" className="hover:text-primary transition-colors">Comparisons</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">vs Turmeric/Curcumin</li>
          </ol>
        </nav>

        <header className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-4">HEAD-TO-HEAD COMPARISON</p>
          <h1 className="text-3xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance">
            PhytoFlex Gold vs <span className="text-secondary">Turmeric / Curcumin</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Curcumin is one instrument. PhytoFlex Gold is the full orchestra — 12 botanicals covering 6 inflammatory pathways
            with 94% absorption. See why isolated curcumin falls short.
          </p>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-primary-container/30">
            <h2 className="text-xl sm:text-headline-md font-bold text-primary-container mb-4 flex items-center gap-2">
              <span className="text-green-500">✓</span> PhytoFlex Gold
            </h2>
            <ul className="space-y-3 text-body-md text-on-surface-variant">
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Curcumin + Boswellia + Rosehip + Hadjod + 8 more</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Covers NF-κB, COX-2, 5-LOX, MMP, TNF-α, PGE2</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> 94% absorption for ALL ingredients</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Fenugreek enhances bioavailability naturally</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> No drug interactions (no piperine)</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Nerve, muscle, bone, cartilage support</li>
            </ul>
          </div>
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/20">
            <h2 className="text-xl sm:text-headline-md font-bold text-on-surface-variant mb-4 flex items-center gap-2">
              <span className="text-red-500">✗</span> Isolated Curcumin/Turmeric
            </h2>
            <ul className="space-y-3 text-body-md text-on-surface-variant">
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Single pathway: NF-κB/COX-2 only</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Misses 5-LOX, MMP, TNF-α pathways</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Poor absorption without enhancers</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Piperine causes drug interactions</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> No cartilage, nerve, bone, muscle support</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Often solvent-extracted, purity unverified</li>
            </ul>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">Detailed Feature Comparison</h2>
          <p className="sm:hidden text-body-sm text-on-surface-variant/70 mb-3 text-center" aria-hidden="true">Swipe horizontally to compare →</p>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[600px]" role="table">
              <caption className="sr-only">Detailed comparison between PhytoFlex Gold and curcumin/turmeric supplements</caption>
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold">Feature</th>
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold text-primary">PhytoFlex Gold</th>
                  <th scope="col" className="py-4 sm:py-6 text-lg sm:text-headline-md font-bold text-on-surface-variant">Curcumin/Turmeric</th>
                </tr>
              </thead>
              <tbody className="text-body-sm sm:text-body-md">
                {comparisonData.map((row) => (
                  <tr key={row.feature} className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                    <th scope="row" className="py-4 sm:py-6 pr-4 font-bold align-top">{row.feature}</th>
                    <td className="py-4 sm:py-6 pr-4 align-top"><span className="flex items-start gap-2"><span className="text-green-500" aria-hidden="true">✓</span> {row.phytoflex}</span></td>
                    <td className="py-4 sm:py-6 text-on-surface-variant align-top">{row.turmeric}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* The Science Section */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">Why Isolated Curcumin Isn't Enough</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The Pathway Coverage Gap</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Inflammation isn't one pathway — it's a network. Curcumin hits NF-κB and COX-2. But leukotrienes (5-LOX pathway) drive
                neutrophil infiltration in joints. MMPs chew up cartilage. TNF-α amplifies the cytokine storm. PhytoFlex Gold's 12 botanicals
                cover all 6 major pathways simultaneously. Curcumin alone leaves 4 pathways unaddressed.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The Piperine Problem</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Most curcumin supplements add piperine (black pepper) to boost absorption. But piperine inhibits CYP3A4 — the enzyme
                that metabolizes ~50% of prescription drugs. This creates dangerous interactions with blood thinners, antidepressants,
                statins, and more. PhytoFlex Gold uses Fenugreek and liquid delivery for 94% absorption WITHOUT enzyme inhibition.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The Missing Structural Support</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Curcumin reduces inflammation but doesn't rebuild. PhytoFlex Gold adds Rosehip (GOPO for cartilage), Hadjod (bone healing),
                Bamboo (silica for collagen), and Ashwagandha (cortisol management for recovery). You get anti-inflammatory AND structural
                support in one formula — curcumin alone provides neither.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">Synergy &gt; Isolation</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                The whole is greater than the sum of parts. Boswellia's 5-LOX inhibition complements curcumin's COX-2 inhibition.
                Fenugreek enhances curcumin's bioavailability. Nirgundi relaxes muscles around inflamed joints. Malkangni supports nerve
                signaling. This is systems biology — the way nature and clinical science both work best.
              </p>
            </div>
          </div>
        </section>

        {/* Clinical Evidence */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">Clinical Evidence Comparison</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <article className="bg-primary-container/10 border border-primary-container/20 p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary mb-4">PhytoFlex Gold (Combined Evidence)</h3>
              <ul className="space-y-3 text-body-sm sm:text-body-md text-on-surface-variant">
                <li><strong>Curcumin:</strong> 58% discomfort reduction, 50 RCTs, 4,500+ participants (J Med Food 2021)</li>
                <li><strong>Boswellia:</strong> 70% improved comfort in 7 days (BMC Complement Med Ther 2020)</li>
                <li><strong>Rosehip GOPO:</strong> Significant pain reduction, mobility improvement (Osteoarthritis Cartilage 2008)</li>
                <li><strong>Ashwagandha:</strong> Reduced inflammation, improved performance (J Ayurveda Integr Med 2021)</li>
                <li><strong>Ginger:</strong> PGE2 inhibition, warming circulation (J Med Food 2015)</li>
              </ul>
            </article>
            <article className="bg-surface-container-low border border-outline-variant/20 p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-on-surface-variant mb-4">Isolated Curcumin</h3>
              <ul className="space-y-3 text-body-sm sm:text-body-md text-on-surface-variant">
                <li><strong>Absorption:</strong> 2-5% powder, 20-40% capsule without enhancers</li>
                <li><strong>Piperine interaction:</strong> CYP3A4 inhibition — FDA warning on drug interactions</li>
                <li><strong>Liposomal cost:</strong> Rs. 3,000+/month for 60-80% absorption</li>
                <li><strong>Pathway coverage:</strong> NF-κB/COX-2 only; misses 5-LOX, MMP, TNF-α</li>
                <li><strong>Structural support:</strong> None for cartilage, bone, nerve, muscle</li>
              </ul>
            </article>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16" id="faq">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-surface-container-low rounded-xl overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer text-title-sm font-bold text-on-surface list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-on-surface-variant group-open:rotate-180 transition-transform" aria-hidden="true">▼</span>
                </summary>
                <div className="px-6 pb-4"><p className="text-body-md text-on-surface-variant">{faq.answer}</p></div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 md:p-12 text-center">
          <h2 className="text-xl sm:text-headline-md font-bold text-on-surface mb-4">Don't Settle for One Instrument</h2>
          <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            Get the full orchestra. PhytoFlex Gold's 12-botanical formula covers 6 inflammatory pathways with 94% absorption —
            no piperine, no interactions, complete joint support.
          </p>
          <Link href="/#pricing" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">Start Your 12-Week Protocol</Link>
        </section>
      </section>
    </main>
  )
}