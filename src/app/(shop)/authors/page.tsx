import type { Metadata } from "next"
import Link from "next/link"
import { getAllAuthors } from "@/lib/authors"
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo"

export const metadata: Metadata = {
  title: "Expert Authors - PhytoFlex Gold Blog Researchers & Scientists",
  description: "Meet the clinical researchers, formulation scientists, and medical experts behind PhytoFlex Gold's evidence-based joint health content.",
  alternates: {
    canonical: `${SITE_URL}/authors`,
  },
  openGraph: {
    title: "Expert Authors - PhytoFlex Gold Blog Researchers & Scientists",
    description: "Meet the clinical researchers, formulation scientists, and medical experts behind PhytoFlex Gold's evidence-based joint health content.",
    url: `${SITE_URL}/authors`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "PhytoFlex Gold Expert Authors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Expert Authors - PhytoFlex Gold Blog Researchers & Scientists",
    description: "Meet the clinical researchers, formulation scientists, and medical experts behind PhytoFlex Gold's evidence-based joint health content.",
    images: [`${SITE_URL}/opengraph-image`],
  },
}

const authors = getAllAuthors()

export default function AuthorsIndex() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: "Authors", url: `${SITE_URL}/authors` },
  ])

  return (
    <main className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className="max-w-4xl mx-auto px-margin-mobile md:px-gutter-md py-20">
        <header className="mb-12 text-center">
          <h1 className="text-headline-lg font-bold text-on-surface mb-4">
            Expert Authors
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Our content is created and reviewed by clinical researchers, formulation scientists, and medical experts with decades of combined experience in botanical pharmacology, phytochemistry, and joint health outcomes research.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {authors.map((author) => (
            <article key={author.slug} className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/20 hover:border-primary-container/40 transition-colors">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shrink-0 shadow-lg">
                  <span className="text-primary font-bold text-2xl">
                    {author.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h2 className="text-title-md font-bold text-on-surface">{author.name}</h2>
                  <p className="text-body-sm text-primary font-medium">{author.title}</p>
                </div>
              </div>
              <p className="text-body-xs text-on-surface-variant mb-4">{author.credentials}</p>
              <p className="text-body-sm text-on-surface-variant mb-6 leading-relaxed">{author.bio}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {author.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="bg-surface-container-highest text-on-surface-variant px-2 py-1 rounded-full text-xs border border-outline-variant/20"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
              <Link
                href={`/authors/${author.slug}`}
                className="inline-flex items-center gap-2 text-primary font-bold hover:underline text-body-md"
              >
                View Profile →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}