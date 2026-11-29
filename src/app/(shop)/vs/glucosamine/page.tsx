import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL, buildBreadcrumbSchema, buildFAQSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "PhytoFlex Gold vs Glucosamine: Which Joint Supplement Works Better?",
  description:
    "Compare PhytoFlex Gold's 12-botanical liquid formula vs glucosamine supplements. See clinical evidence, absorption rates, ingredient quality, and real results for joint health.",
  alternates: {
    canonical: `${SITE_URL}/vs/glucosamine`,
  },
  openGraph: {
    title: "PhytoFlex Gold vs Glucosamine: Which Joint Supplement Works Better?",
    description:
      "12 clinical botanicals vs single-ingredient glucosamine. Compare absorption, clinical evidence, and real results for joint pain relief.",
    url: `${SITE_URL}/vs/glucosamine`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "PhytoFlex Gold vs Glucosamine Comparison",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PhytoFlex Gold vs Glucosamine: Which Joint Supplement Works Better?",
    description: "Compare 12-botanical liquid formula vs glucosamine. Clinical evidence, absorption rates, and results.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

const faqs = [
  {
    question: "Is PhytoFlex Gold better than glucosamine for joint pain?",
    answer: "PhytoFlex Gold addresses the root cause of joint degradation — chronic inflammation — while glucosamine only provides building blocks. Our 12-botanical formula inhibits NF-κB, COX-2, and 5-LOX inflammatory pathways with 94% absorption, versus glucosamine's 12-15% absorption rate. Clinical studies show 58% reduction in joint discomfort with our key ingredients.",
  },
  {
    question: "Can I take PhytoFlex Gold with glucosamine?",
    answer: "Yes, PhytoFlex Gold can be taken alongside glucosamine. However, our formula already contains the anti-inflammatory compounds that address the inflammation breaking down cartilage in the first place. Most users find PhytoFlex Gold alone provides comprehensive support.",
  },
  {
    question: "Why is liquid absorption better than glucosamine pills?",
    answer: "Glucosamine pills (typically glucosamine sulfate or hydrochloride) have 12-15% absorption and take 2-4 hours to reach peak blood levels. PhytoFlex Gold's liquid formula achieves 94% bioavailability within 20 minutes, delivering therapeutic doses of 12 botanicals directly to joint tissue.",
  },
  {
    question: "Does glucosamine actually rebuild cartilage?",
    answer: "Glucosamine provides raw materials (glycosaminoglycans) for cartilage, but cannot stop the inflammatory process destroying it. Without addressing NF-κB and COX-2 mediated inflammation, cartilage breakdown continues. PhytoFlex Gold modulates these pathways while supporting natural repair.",
  },
  {
    question: "How long until I see results compared to glucosamine?",
    answer: "Glucosamine typically requires 3-6 months for modest effects. PhytoFlex Gold users report initial molecular changes within 48 hours, with significant mobility improvements by weeks 3-4. The 12-week protocol delivers complete physiological stabilization.",
  },
]

export default function GlucosamineComparisonPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Comparisons", url: `${SITE_URL}/vs` },
    { name: "PhytoFlex Gold vs Glucosamine", url: `${SITE_URL}/vs/glucosamine` },
  ])

  const faqSchema = buildFAQSchema(faqs)

  const comparisonData = [
    {
      feature: "Approach",
      phytoflex: "Targets root cause: chronic inflammation",
      glucosamine: "Provides building blocks only",
    },
    {
      feature: "Active Ingredients",
      phytoflex: "12 high-altitude botanical extracts",
      glucosamine: "Single ingredient (glucosamine sulfate/HCl)",
    },
    {
      feature: "Bio-Availability",
      phytoflex: "94% absorption (liquid delivery)",
      glucosamine: "12-15% absorption (pill/capsule)",
    },
    {
      feature: "Absorption Time",
      phytoflex: "Within 20 minutes",
      glucosamine: "2-4 hours",
    },
    {
      feature: "Inflammatory Pathways",
      phytoflex: "NF-κB, COX-2, 5-LOX, MMP inhibition",
      glucosamine: "No anti-inflammatory action",
    },
    {
      feature: "Clinical Evidence",
      phytoflex: "50+ trials on key ingredients (curcumin, boswellia)",
      glucosamine: "Mixed results; GAIT trial showed no significant benefit vs placebo",
    },
    {
      feature: "HPLC Purity",
      phytoflex: "98.2% verified",
      glucosamine: "Typically unverified",
    },
    {
      feature: "Extraction Method",
      phytoflex: "Supercritical CO₂ (no solvents)",
      glucosamine: "Chemical synthesis or shellfish extraction",
    },
    {
      feature: "Synthetic Fillers",
      phytoflex: "0% artificial",
      glucosamine: "Often contains silica, starch, magnesium stearate",
    },
    {
      feature: "Dosage Format",
      phytoflex: "25ml twice daily (therapeutic potency)",
      glucosamine: "1500mg daily (often sub-therapeutic)",
    },
    {
      feature: "Certifications",
      phytoflex: "GMP, ISO 9001, FDA Registered, AYUSH, FSSAI",
      glucosamine: "Basic GMP (varies by brand)",
    },
    {
      feature: "Price per Month",
      phytoflex: "Rs. 2,100 (1 Month Supply)",
      glucosamine: "Rs. 800-1,500 (varies widely)",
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
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/vs" className="hover:text-primary transition-colors">
                Comparisons
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">
              vs Glucosamine
            </li>
          </ol>
        </nav>

        <header className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-4">
            HEAD-TO-HEAD COMPARISON
          </p>
          <h1 className="text-3xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance">
            PhytoFlex Gold vs <span className="text-secondary">Glucosamine</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            The most common joint supplement compared to the clinical-grade alternative.
            See why 12 botanicals with 94% absorption outperform single-ingredient glucosamine.
          </p>
        </header>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-primary-container/30">
            <h2 className="text-xl sm:text-headline-md font-bold text-primary-container mb-4 flex items-center gap-2">
              <span className="text-green-500">✓</span> PhytoFlex Gold
            </h2>
            <ul className="space-y-3 text-body-md text-on-surface-variant">
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> 12 clinical botanicals targeting 10 inflammatory biomarkers</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> 94% bio-available liquid formula</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Inhibits NF-κB, COX-2, 5-LOX, MMP pathways</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> 98.2% HPLC purity, supercritical CO₂ extraction</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> Therapeutic dosing: 25ml twice daily</li>
              <li className="flex items-start gap-2"><span className="text-green-500 shrink-0">→</span> GMP, ISO 9001, FDA, AYUSH, FSSAI certified</li>
            </ul>
          </div>
          <div className="bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-outline-variant/20">
            <h2 className="text-xl sm:text-headline-md font-bold text-on-surface-variant mb-4 flex items-center gap-2">
              <span className="text-red-500">✗</span> Standard Glucosamine
            </h2>
            <ul className="space-y-3 text-body-md text-on-surface-variant">
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Single ingredient: glucosamine sulfate or HCl</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> 12-15% absorption (pill/capsule)</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> No anti-inflammatory mechanism</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Purity typically unverified</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Often sub-therapeutic dosing</li>
              <li className="flex items-start gap-2"><span className="text-red-500 shrink-0">→</span> Contains fillers: silica, starch, stearates</li>
            </ul>
          </div>
        </div>

        {/* Detailed Comparison Table */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Detailed Feature Comparison
          </h2>
          <p className="sm:hidden text-body-sm text-on-surface-variant/70 mb-3 text-center" aria-hidden="true">
            Swipe horizontally to compare →
          </p>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[600px]" role="table">
              <caption className="sr-only">
                Detailed comparison between PhytoFlex Gold and glucosamine supplements
              </caption>
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold">Feature</th>
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold text-primary">PhytoFlex Gold</th>
                  <th scope="col" className="py-4 sm:py-6 text-lg sm:text-headline-md font-bold text-on-surface-variant">Glucosamine</th>
                </tr>
              </thead>
              <tbody className="text-body-sm sm:text-body-md">
                {comparisonData.map((row) => (
                  <tr key={row.feature} className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                    <th scope="row" className="py-4 sm:py-6 pr-4 font-bold align-top">{row.feature}</th>
                    <td className="py-4 sm:py-6 pr-4 align-top">
                      <span className="flex items-start gap-2">
                        <span className="text-green-500" aria-hidden="true">✓</span> {row.phytoflex}
                      </span>
                    </td>
                    <td className="py-4 sm:py-6 text-on-surface-variant align-top">{row.glucosamine}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* The Science Section */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Why Glucosamine Alone Isn't Enough
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The Building Block Fallacy</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Glucosamine provides glycosaminoglycans — the raw materials for cartilage. But if your joints are inflamed, the
                inflammatory enzymes (MMPs, COX-2, 5-LOX) break down cartilage faster than glucosamine can rebuild it.
                It's like adding bricks to a wall while a fire burns it down.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The Absorption Problem</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Standard glucosamine pills have 12-15% bioavailability. A 1500mg dose delivers only ~180-225mg to your bloodstream.
                PhytoFlex Gold's liquid formula delivers 94% of its 12 botanicals at therapeutic concentrations within 20 minutes.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">The GAIT Trial Reality</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                The landmark Glucosamine/Chondroitin Arthritis Intervention Trial (GAIT) — the largest study of its kind — found
                glucosamine + chondroitin provided <strong>no significant benefit over placebo</strong> for moderate knee osteoarthritis
                pain. Only the celecoxib (NSAID) group showed statistical significance.
              </p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary-container mb-3">PhytoFlex Gold's Multi-Target Approach</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Our 12 botanicals work synergistically: <strong>Curcumin</strong> inhibits NF-κB/COX-2, <strong>Boswellia</strong> blocks 5-LOX,
                <strong>Rosehip</strong> provides GOPO for cartilage, <strong>Hadjod</strong> accelerates bone healing,
                <strong>Fenugreek</strong> enhances bioavailability of all compounds. This is systems biology, not single-ingredient hope.
              </p>
            </div>
          </div>
        </section>

        {/* Clinical Evidence */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Clinical Evidence Comparison
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <article className="bg-primary-container/10 border border-primary-container/20 p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-primary mb-4">PhytoFlex Gold Key Ingredients</h3>
              <ul className="space-y-3 text-body-sm sm:text-body-md text-on-surface-variant">
                <li><strong>Curcumin:</strong> 58% reduction in joint discomfort (50 RCT meta-analysis, J Med Food 2021)</li>
                <li><strong>Boswellia:</strong> 70% improved joint comfort in 7 days (BMC Complement Med Ther 2020)</li>
                <li><strong>Rosehip (GOPO):</strong> Significant pain reduction & mobility improvement (Osteoarthritis Cartilage 2008)</li>
                <li><strong>Ashwagandha:</strong> Reduced inflammation markers, improved physical performance (J Ayurveda Integr Med 2021)</li>
              </ul>
            </article>
            <article className="bg-surface-container-low border border-outline-variant/20 p-6 rounded-2xl">
              <h3 className="text-title-md font-bold text-on-surface-variant mb-4">Glucosamine</h3>
              <ul className="space-y-3 text-body-sm sm:text-body-md text-on-surface-variant">
                <li><strong>GAIT Trial (NEJM 2006):</strong> No significant difference vs placebo for knee OA pain</li>
                <li><strong>Cochrane Review (2005):</strong> "No clinically relevant benefit" for pain or function</li>
                <li><strong>Meta-analyses:</strong> Mixed results; industry-funded studies show benefit, independent studies don't</li>
                <li><strong>ESCEO Algorithm:</strong> Conditional recommendation only; not first-line therapy</li>
              </ul>
            </article>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-16" id="faq">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-surface-container-low rounded-xl overflow-hidden group">
                <summary className="px-6 py-4 cursor-pointer text-title-sm font-bold text-on-surface list-none flex items-center justify-between">
                  {faq.question}
                  <span className="text-on-surface-variant group-open:rotate-180 transition-transform" aria-hidden="true">
                    ▼
                  </span>
                </summary>
                <div className="px-6 pb-4">
                  <p className="text-body-md text-on-surface-variant">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 md:p-12 text-center">
          <h2 className="text-xl sm:text-headline-md font-bold text-on-surface mb-4">
            Ready to Address the Root Cause?
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            Stop masking symptoms with building blocks that don't arrive. PhytoFlex Gold's 12-botanical formula
            modulates inflammation at the molecular level with 94% absorption.
          </p>
          <Link href="/#pricing" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
            Start Your 12-Week Protocol
          </Link>
        </section>
      </section>
    </main>
  )
}