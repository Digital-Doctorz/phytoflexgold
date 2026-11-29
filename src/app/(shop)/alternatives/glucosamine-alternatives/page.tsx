import type { Metadata } from "next"
import Link from "next/link"
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Best Glucosamine Alternatives: Natural Joint Supplements That Actually Work",
  description:
    "Looking for glucosamine alternatives? Discover natural joint supplements with better clinical evidence. Curcumin, boswellia, rosehip, and more for joint pain relief.",
  alternates: {
    canonical: `${SITE_URL}/alternatives/glucosamine-alternatives`,
  },
  openGraph: {
    title: "Best Glucosamine Alternatives: Natural Joint Supplements That Actually Work",
    description:
      "Natural joint supplements with better clinical evidence than glucosamine. Curcumin, boswellia, rosehip compared for joint pain relief.",
    url: `${SITE_URL}/alternatives/glucosamine-alternatives`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Glucosamine Alternatives - Natural Joint Supplements",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Glucosamine Alternatives: Natural Joint Supplements That Actually Work",
    description: "Natural joint supplements with better clinical evidence than glucosamine.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

export default function GlucosamineAlternativesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Alternatives", url: `${SITE_URL}/alternatives` },
    { name: "Glucosamine Alternatives", url: `${SITE_URL}/alternatives/glucosamine-alternatives` },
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
            <li><Link href="/alternatives" className="hover:text-primary transition-colors">Alternatives</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">Glucosamine Alternatives</li>
          </ol>
        </nav>

        <header className="mb-12 text-center max-w-3xl mx-auto">
          <p className="text-label-md font-semibold text-primary uppercase tracking-widest mb-4">ALTERNATIVE THERAPIES</p>
          <h1 className="text-3xl sm:text-display-sm md:text-display-lg font-extrabold leading-[1.05] mb-5 sm:mb-6 text-balance">
            Best <span className="text-secondary">Glucosamine Alternatives</span>
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            The GAIT trial found glucosamine no better than placebo. Discover natural joint supplements with stronger clinical evidence for joint pain relief and mobility.
          </p>
        </header>

        {/* Why alternatives */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Why Look Beyond Glucosamine?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <article className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
              <h3 className="text-title-md font-bold text-primary-container mb-3">GAIT Trial: No Benefit vs Placebo</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                The landmark Glucosamine/Chondroitin Arthritis Intervention Trial — largest ever conducted — found glucosamine + chondroitin provided no statistically significant benefit over placebo for knee osteoarthritis pain.
              </p>
            </article>
            <article className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
              <h3 className="text-title-md font-bold text-primary-container mb-3">No Anti-Inflammatory Action</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Glucosamine provides cartilage building blocks but does nothing to stop the inflammatory enzymes (NF-κB, COX-2, 5-LOX, MMPs) actively destroying cartilage.
              </p>
            </article>
            <article className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20">
              <h3 className="text-title-md font-bold text-primary-container mb-3">Slow Onset</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                Glucosamine requires 3-6 months for modest effects. Botanical alternatives like boswellia show results in days; curcumin shows benefits within weeks.
              </p>
            </article>
          </div>
        </section>

        {/* Alternatives table */}
        <section className="mb-16">
          <h2 className="text-xl sm:text-headline-md font-bold text-center mb-8">
            Top Glucosamine Alternatives
          </h2>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse min-w-[600px]" role="table">
              <caption className="sr-only">Glucosamine alternatives comparison</caption>
              <thead>
                <tr className="border-b border-outline-variant/30">
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold">Alternative</th>
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold text-primary">Mechanism</th>
                  <th scope="col" className="py-4 sm:py-6 text-lg sm:text-headline-md font-bold text-on-surface-variant">Key Evidence</th>
                  <th scope="col" className="py-4 sm:py-6 pr-4 text-lg sm:text-headline-md font-bold text-on-surface-variant">Price Range</th>
                </tr>
              </thead>
              <tbody className="text-body-sm sm:text-body-md">
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                  <td className="py-4 sm:py-6 pr-4 font-bold align-top"><a href="/vs/glucosamine" className="hover:text-primary transition-colors">Curcumin</a></td>
                  <td className="py-4 sm:py-6 align-top">NF-κB, COX-2 inhibition</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">58% discomfort reduction (50 RCTs)</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Rs. 1,000-2,000/mo</td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                  <td className="py-4 sm:py-6 pr-4 font-bold align-top"><a href="/vs/turmeric-curcumin" className="hover:text-primary transition-colors">Boswellia Serrata</a></td>
                  <td className="py-4 sm:py-6 align-top">5-LOX inhibition, MMP inhibition</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">70% comfort improvement in 7 days</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Rs. 800-1,500/mo</td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                  <td className="py-4 sm:py-6 pr-4 font-bold align-top">Rosehip (GOPO)</td>
                  <td className="py-4 sm:py-6 align-top">Cartilage structural support, PGE2 inhibition</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Pain reduction + mobility improvement</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Rs. 1,000-2,000/mo</td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                  <td className="py-4 sm:py-6 pr-4 font-bold align-top">Ashwagandha</td>
                  <td className="py-4 sm:py-6 align-top">Cortisol management, inflammation reduction</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Reduced inflammatory markers (2021)</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Rs. 800-1,500/mo</td>
                </tr>
                <tr className="border-b border-outline-variant/10 hover:bg-surface-container/40 transition-colors">
                  <td className="py-4 sm:py-6 pr-4 font-bold align-top"><Link href="/" className="hover:text-primary transition-colors">PhytoFlex Gold (Full-Spectrum)</Link></td>
                  <td className="py-4 sm:py-6 align-top">All 6 pathways — combined synergy</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">12 botanicals, 94% absorption</td>
                  <td className="py-4 sm:py-6 align-top text-on-surface-variant">Rs. 810-5900/mo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="bg-surface-container-low rounded-2xl p-6 sm:p-8 md:p-12 text-center">
          <h2 className="text-xl sm:text-headline-md font-bold text-on-surface mb-4">
            Ready to Switch from Glucosamine?
          </h2>
          <p className="text-body-lg text-on-surface-variant mb-8 max-w-xl mx-auto">
            PhytoFlex Gold combines curcumin, boswellia, rosehip, and 9 other botanicals in one formula with 94% absorption — covering all inflammatory pathways glucosamine misses.
          </p>
          <Link href="/#pricing" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-base font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary/50 disabled:pointer-events-none disabled:cursor-not-allowed bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg">
            Start Your Protocol
          </Link>
        </section>
      </section>
    </main>
  )
}
