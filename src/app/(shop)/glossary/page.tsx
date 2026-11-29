import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Joint Health Glossary: Botanical Supplement Terms Explained",
  description:
    "Joint health glossary explaining NF-κB, COX-2, 5-LOX, HPLC purity, bio-availability, and other botanical supplement terms used in PhytoFlex Gold.",
  alternates: {
    canonical: `${SITE_URL}/glossary`,
  },
  openGraph: {
    title: "Joint Health Glossary: Botanical Supplement Terms Explained",
    description:
      "NF-κB, COX-2, 5-LOX, HPLC purity, bio-availability - joint health terms explained in plain language.",
    url: `${SITE_URL}/glossary`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Joint Health Glossary - Botanical Supplement Terms",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joint Health Glossary: Botanical Supplement Terms Explained",
    description: "NF-κB, COX-2, 5-LOX, HPLC purity, bio-availability terms explained.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

const glossaryTerms = [
  {
    term: "NF-κB",
    definition: "A protein complex that controls transcription of DNA, cytokine production, and cell survival. In joint health, NF-κB is a master regulator of inflammatory responses — activating it triggers joint inflammation.",
    category: "Inflammatory Pathways",
    related: ["COX-2", "Curcumin", "Boswellia"],
  },
  {
    term: "COX-2",
    definition: "Cyclooxygenase-2 enzyme that produces prostaglandins — key inflammatory mediators in joint tissue. Selective COX-2 inhibitors reduce inflammation without affecting the stomach-protecting COX-1 enzyme.",
    category: "Inflammatory Pathways",
    related: ["NF-κB", "Curcumin", "Ginger"],
  },
  {
    term: "5-LOX",
    definition: "5-Lipoxygenase enzyme that produces leukotrienes — powerful inflammatory mediators in joint tissue. Boswellia serrata is one of few natural compounds that directly inhibits 5-LOX.",
    category: "Inflammatory Pathways",
    related: ["Boswellia", "NF-κB"],
  },
  {
    term: "MMP",
    definition: "Matrix metalloproteinases — enzymes that break down cartilage and connective tissue. Inhibiting MMPs helps preserve joint structure during inflammatory conditions.",
    category: "Joint Structure",
    related: ["Boswellia", "Rosehip", "Cartilage"],
  },
  {
    term: "HPLC Purity",
    definition: "High-Performance Liquid Chromatography — the gold-standard lab test for measuring purity and concentration of active compounds. 98.2% HPLC purity means each batch is verified free of contaminants.",
    category: "Quality Standards",
    related: ["GMP", "FDA", "Certifications"],
  },
  {
    term: "Bio-Availability",
    definition: "The percentage of an ingested compound that reaches systemic circulation unchanged. Liquid formulas (94% bio-available) outperform capsules (12-40%) by bypassing dissolution steps.",
    category: "Delivery & Absorption",
    related: ["Liquid Formula", "Curcumin", "Fenugreek"],
  },
  {
    term: "AKBA",
    definition: "3-O-acetyl-11-keto-β-boswellic acid — the most potent anti-inflammatory boswellic acid in Boswellia serrata. Directly inhibits 5-LOX enzyme.",
    category: "Botanical Compounds",
    related: ["Boswellia", "5-LOX"],
  },
  {
    term: "GOPO",
    definition: "Galactolipid compound in rosehip (Rosa canina) that provides structural support for cartilage membranes and reduces joint pain.",
    category: "Botanical Compounds",
    related: ["Rosehip", "Cartilage"],
  },
  {
    term: "Curcuminoids",
    definition: "The class of compounds in turmeric that give it anti-inflammatory properties. Curcumin is the primary active curcuminoid.",
    category: "Botanical Compounds",
    related: ["Curcumin", "Turmeric"],
  },
  {
    term: "Supercritical CO2 Extraction",
    definition: "Solvent-free extraction using pressurized carbon dioxide. Preserves delicate botanical compounds without chemical residues - unlike hexane or acetone extraction.",
    category: "Extraction Methods",
    related: ["HPLC Purity", "Quality Standards"],
  },
  {
    term: "GMP Certified",
    definition: "Good Manufacturing Practice certification — ensures products are consistently produced and controlled according to quality standards.",
    category: "Certifications",
    related: ["FDA", "FSSAI", "ISO 9001"],
  },
  {
    term: "FSSAI Licensed",
    definition: "Food Safety and Standards Authority of India license — mandatory for food and supplement manufacturers operating in India.",
    category: "Certifications",
    related: ["GMP", "FDA"],
  },
  {
    term: "AYUSH Approved",
    definition: "Ministry of AYUSH (Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy) - Indian government body certifying traditional medicine products.",
    category: "Certifications",
    related: ["GMP", "Ayurveda"],
  },
]

export default function GlossaryPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Glossary", url: `${SITE_URL}/glossary` },
  ])

  return (
    <main className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="max-w-container-max mx-auto px-margin-mobile md:px-gutter-md py-16 sm:py-20">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">Glossary</li>
          </ol>
        </nav>

        <header className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-4">TERMINOLOGY REFERENCE</p>
          <h1 className="text-3xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance">
            Joint Health <span className="text-secondary">Glossary</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Plain-language explanations of botanical supplement terms used across PhytoFlex Gold content.
          </p>
        </header>

        {/* Grouped by category */}
        <section className="space-y-12 max-w-4xl mx-auto">
          {[
            { name: "Inflammatory Pathways", color: "text-primary-container" },
            { name: "Botanical Compounds", color: "text-secondary" },
            { name: "Joint Structure", color: "text-primary-container" },
            { name: "Quality Standards", color: "text-secondary" },
            { name: "Delivery & Absorption", color: "text-primary-container" },
            { name: "Certifications", color: "text-secondary" },
          ].map((category) => {
            const terms = glossaryTerms.filter((t) => t.category === category.name)
            return (
              <section key={category.name}>
                <h2 className={`text-xl sm:text-headline-md font-bold ${category.color} mb-6 uppercase tracking-widest`}>
                  {category.name}
                </h2>
                <dl className="space-y-4">
                  {terms.map((term) => (
                    <div key={term.term} className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/20">
                      <dt className="font-bold text-on-surface mb-2">{term.term}</dt>
                      <dd className="text-body-md text-on-surface-variant leading-relaxed">{term.definition}</dd>
                      <div className="flex gap-2 mt-3">
                        {term.related.map((r) => (
                          <span key={r} className="text-body-xs sm:text-body-sm text-on-surface-variant px-2 py-1 rounded bg-surface-container-highest border border-outline-variant/30">
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </dl>
              </section>
            )
          })}
        </section>

        {/* CTA */}
        <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 md:p-12 text-center mt-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-on-surface mb-4">
            See These Terms in Action
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            PhytoFlex Gold targets all 6 inflammatory pathways explained above — with 94% absorption and 98.2% HPLC purity.
          </p>
          <Link href="/#pricing" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
            Start Your Protocol
          </Link>
        </section>
      </section>
    </main>
  )
}
