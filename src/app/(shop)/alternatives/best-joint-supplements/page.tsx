import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL, buildBreadcrumbSchema, buildFAQSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Best Joint Supplements: Top Natural Formulas for Joint Pain Relief",
  description:
    "Discover the top-rated natural joint supplements. From curcumin to boswellia, find the best scientifically-backed formulas for joint health and mobility.",
  alternates: {
    canonical: `${SITE_URL}/alternatives/best-joint-supplements`,
  },
  openGraph: {
    title: "Best Joint Supplements: Top Natural Formulas for Joint Pain Relief",
    description:
      "Top-rated joint supplements: curcumin, boswellia, rosehip, glucosamine, and more. Evidence-backed recommendations for joint pain relief.",
    url: `${SITE_URL}/alternatives/best-joint-supplements`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Best Joint Supplements - Top Natural Formulas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Joint Supplements: Top Natural Formulas for Joint Pain Relief",
    description: "Top-rated joint supplements for joint pain relief. Evidence-backed recommendations.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

const faqs = [
  {
    question: "What is the best joint supplement?",
    answer: "The best joint supplements combine multiple anti-inflammatory botanicals with demonstrated clinical efficacy. Based on current evidence, curcumin (with enhanced absorption) and boswellia are top-tier, but full-spectrum formulas like PhytoFlex Gold often provide superior coverage by addressing multiple inflammatory pathways simultaneously.",
  },
  {
    question: "Are there natural joint supplements that work?",
    answer: "Yes. Multiple clinical trials show curcumin reduces joint discomfort by up to 58%, boswellia improves mobility in 7 days, and rosehip reduces pain and inflammation. When combined with proper delivery (liquid, liposomal, or piperine-enhanced) and additional structural support (collagen, bone healing herbs), these become truly effective formulations.",
  },
  {
    question: "How much does the best joint supplement cost?",
    answer: "Quality joint supplements range from Rs. 800 (basic glucosamine) to Rs. 5,000+ per month (advanced full-spectrum formulas). The best value is typically found in mid-range products that combine clinically-proven botanicals with good delivery technology.",
  },
  {
    question: "Can I take multiple joint supplements together?",
    answer: "Sometimes yes, but not always. Full-spectrum formulas (like PhytoFlex Gold) combine multiple anti-inflammatory botanicals into one product. If you take single-ingredient supplements (curcumin, boswellia, glucosamine), they can complement each other but may also have overlapping mechanisms.",
  },
  {
    question: "How long does it take for joint supplements to work?",
    answer: "Based on clinical evidence: curcumin shows effects within weeks, boswellia within days. Most users report significant improvement within 3-4 weeks. The full 12-week clinical protocol delivers complete physiological stabilization and peak vitality.",
  },
]

const topJointSupplements = [
  {
    rank: 1,
    name: "PhytoFlex Gold",
    category: "Full-Spectrum Clinical Formula",
    bestFor: "Comprehensive joint pain relief & inflammation",
    rating: "New — collecting verified reviews",
    price: "Rs. 810-5900/mo",
    url: "/",
    isTopPick: true,
    features: [
      "12 clinically-proven botanicals",
      "94% bio-available liquid formula",
      "98.2% HPLC purity",
      "6 inflammatory pathways addressed",
      "12-week clinical protocol",
      "GMP/ISO/FDA/AYUSH/FSSAI certified",
    ],
    highlight: "Most comprehensive option — addresses root cause + supports structure",
  },
  {
    rank: 2,
    name: "Curcumin + Enhanced Absorption",
    category: "Single Anti-Inflammatory",
    bestFor: "Fast-acting natural anti-inflammatory",
    rating: "Based on clinical literature",
    price: "Rs. 1,000-2,000/mo",
    url: "/vs/turmeric-curcumin",
    isTopPick: false,
    features: [
      "Curcumin with piperine or liposomal delivery",
      "58% discomfort reduction (clinical)",
      "NF-κB + COX-2 inhibition",
      "Cost-effective entry point",
    ],
    highlight: "Great for pure inflammation targeting; limited pathway coverage",
  },
  {
    rank: 3,
    name: "Boswellia Serrata",
    category: "5-LOX Inhibition",
    bestFor: "Joint comfort & mobility",
    rating: "Based on clinical literature",
    price: "Rs. 800-1,500/mo",
    url: "/vs/turmeric-curcumin",
    isTopPick: false,
    features: [
      "AKBA-rich high-potency extract",
      "5-LOX inhibition (unique pathway)",
      "70% comfort improvement in 7 days",
      "MMP inhibition for cartilage protection",
    ],
    highlight: "Fast-acting comfort; misses anti-inflammatory breadth",
  },
  {
    rank: 4,
    name: "Glucosamine + Chondroitin",
    category: "Structural Building Blocks",
    bestFor: "Cartilage building (if no inflammation)",
    rating: "GAIT trial: no significant benefit",
    price: "Rs. 800-1,500/mo",
    url: "/vs/glucosamine",
    isTopPick: false,
    features: [
      "Glucosamine for cartilage building",
      "Chondroitin sulfate support",
      "No anti-inflammatory action",
      "GAIT trial showed no benefit vs placebo",
    ],
    highlight: "Limited evidence (GAIT trial negative); building blocks without anti-inflammatory protection",
  },
  {
    rank: 5,
    name: "Collagen Peptides + Vitamin C",
    category: "Structural Support",
    bestFor: "Cartilage maintenance",
    rating: "Based on structural studies",
    price: "Rs. 1,000-2,000/mo",
    url: "/blog/joint-health-exercise-recovery",
    isTopPick: false,
    features: [
      "Type II collagen for cartilage",
      "Vitamin C for collagen synthesis",
      "Omega-3 fatty acids",
      "Synergistic with botanical anti-inflammatories",
    ],
    highlight: "Structural support complements but doesn't replace anti-inflammatory formulas",
  },
]

export default function BestJointSupplementsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Alternatives", url: `${SITE_URL}/alternatives` },
    { name: "Best Joint Supplements", url: `${SITE_URL}/alternatives/best-joint-supplements` },
  ])

  const faqSchema = buildFAQSchema(faqs)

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
            <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/alternatives" className="hover:text-primary transition-colors">Alternatives</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">Best Joint Supplements</li>
          </ol>
        </nav>

        <header className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-4">EVIDENCE-BASED RANKINGS</p>
          <h1 className="text-3xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance">
            Best <span className="text-secondary">Joint Supplements</span> of 2026
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Curated, scientifically-vetted formulas ranked by clinical evidence, absorption rates, and real-world efficacy for joint pain relief.
          </p>
        </header>

        {/* Top Pick */}
        <div className="max-w-3xl mx-auto mb-16">
          <article className="bg-primary-container/10 border-2 border-primary-container/40 p-6 sm:p-8 rounded-2xl">
            <div className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
              🏆 #1 TOP PICK
            </div>
            <h2 className="text-2xl sm:text-headline-md font-bold text-on-surface mb-3">PhytoFlex Gold</h2>
            <p className="text-body-lg text-on-surface-variant mb-4">{topJointSupplements[0].highlight}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {topJointSupplements[0].features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-body-md text-on-surface-variant">
                  <span className="text-green-500 shrink-0">✓</span> {f}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between mb-6">
              <span className="text-body-md text-on-surface-variant">Starting price:</span>
              <span className="text-2xl font-bold text-on-surface">{topJointSupplements[0].price}</span>
            </div>
            <Link href="/#pricing" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
              Try PhytoFlex Gold Now
            </Link>
          </article>
        </div>

        {/* Rankings List */}
        <div className="max-w-3xl mx-auto mb-16 space-y-6">
          {topJointSupplements.slice(1).map((s) => (
            <article key={s.rank} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20 hover:border-primary-container/40 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-2xl font-bold ${s.isTopPick ? "text-primary" : "text-on-surface-variant"}`}>{s.rank}</span>
                <span className="bg-surface-container-high text-on-surface-variant px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-widest">{s.category}</span>
              </div>
              <h2 className="text-xl font-bold text-on-surface mb-2">{s.name}</h2>
              <p className="text-body-md text-on-surface-variant mb-3">{s.highlight}</p>
              <div className="flex items-center justify-between mb-4 text-sm">
                <span className="text-body-md text-on-surface-variant">Rating: <strong className="text-secondary">{s.rating}</strong></span>
                <span className="text-body-md text-on-surface-variant">Price: <strong className="text-on-surface">{s.price}</strong></span>
              </div>
              <ul className="space-y-2 mb-4">
                {s.features.slice(0, 4).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-body-sm sm:text-body-md text-on-surface-variant">
                    <span className="text-green-500 shrink-0">→</span> {f}
                  </li>
                ))}
              </ul>
              <Link href={s.url} className="text-primary font-bold hover:underline">
                View details →
              </Link>
            </article>
          ))}
        </div>

        {/* Comparison CTA */}
        <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 md:p-12 text-center">
          <h2 className="text-xl sm:text-headline-md font-bold text-on-surface mb-4">
            See How PhytoFlex Gold Compares
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            Side-by-side comparisons with glucosamine and turmeric/curcumin reveal why multi-botanical formulas outperform single-ingredient approaches.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/vs/glucosamine" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
              vs Glucosamine
            </Link>
            <Link href="/vs/turmeric-curcumin" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
              vs Turmeric
            </Link>
          </div>
        </section>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Best Joint Supplements 2026",
            description: "Top-rated natural joint supplements ranked by clinical evidence and absorption rates",
            numberOfItems: topJointSupplements.length,
            itemListElement: topJointSupplements.map((item) => ({
              "@type": "ListItem",
              position: item.rank,
              name: item.name,
              description: item.highlight,
              category: item.category,
              url: `${SITE_URL}${item.url}`,
              offers: {
                "@type": "Offer",
                priceCurrency: "INR",
                price: item.price.replace(/[^\d]/g, ""),
                availability: "https://schema.org/InStock",
              },
            })),
          }),
        }}
      />
    </main>
  )
}
