import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getAuthor, getAllAuthors } from "@/lib/authors"
import { SITE_URL, buildBreadcrumbSchema } from "@/lib/seo"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllAuthors().map((author) => ({ slug: author.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const author = getAuthor(slug)
  if (!author) return {}

  return {
    title: `${author.name} - PhytoFlex Gold Expert Author`,
    description: `${author.credentials}. ${author.bio}`,
    alternates: {
      canonical: `${SITE_URL}/authors/${author.slug}`,
    },
    openGraph: {
      title: `${author.name} - PhytoFlex Gold Expert Author`,
      description: author.bio,
      url: `${SITE_URL}/authors/${author.slug}`,
      type: "profile",
      images: [
        {
          url: `${SITE_URL}${author.avatar}`,
          width: 400,
          height: 400,
          alt: author.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${author.name} - PhytoFlex Gold Expert Author`,
      description: author.bio,
      images: [`${SITE_URL}${author.avatar}`],
    },
  }
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params
  const author = getAuthor(slug)
  if (!author) notFound()

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: SITE_URL },
    { name: "Blog", url: `${SITE_URL}/blog` },
    { name: "Authors", url: `${SITE_URL}/authors` },
    { name: author.name, url: `${SITE_URL}/authors/${author.slug}` },
  ])

  return (
    <main className="bg-background min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: author.name,
            jobTitle: author.title,
            worksFor: {
              "@type": "Organization",
              name: "Liquid Health",
              url: SITE_URL,
            },
            description: author.bio,
            image: `${SITE_URL}${author.avatar}`,
            url: `${SITE_URL}/authors/${author.slug}`,
            sameAs: [
              author.social?.linkedin,
              author.social?.twitter,
              author.social?.orcid,
            ].filter(Boolean),
            knowsAbout: author.specialties,
          }),
        }}
      />
      <article className="max-w-3xl mx-auto px-margin-mobile md:px-gutter-md py-20">
        <nav className="mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-primary transition-colors">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/authors" className="hover:text-primary transition-colors">
                Authors
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-on-surface" aria-current="page">
              {author.name}
            </li>
          </ol>
        </nav>

        <header className="mb-12 text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-primary-container flex items-center justify-center shadow-lg">
            <span className="text-primary font-bold text-3xl">
              {author.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <h1 className="text-headline-lg font-bold text-on-surface mb-3">
            {author.name}
          </h1>
          <p className="text-body-lg text-primary mb-2">{author.title}</p>
          <p className="text-body-md text-on-surface-variant mb-6">{author.credentials}</p>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {author.specialties.map((specialty) => (
              <span
                key={specialty}
                className="bg-surface-container-low text-on-surface-variant px-3 py-1 rounded-full text-sm border border-outline-variant/20"
              >
                {specialty}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-center gap-4">
            {author.social?.linkedin && (
              <a
                href={author.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            )}
            {author.social?.twitter && (
              <a
                href={author.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
            )}
            {author.social?.orcid && (
              <a
                href={author.social.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="text-on-surface-variant hover:text-primary transition-colors"
                aria-label="ORCID"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.52 18.72h-4.32v-5.28h-1.44v5.28H6.48V5.28h1.44v5.28h4.32V5.28h1.44z"/></svg>
              </a>
            )}
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-body-lg text-on-surface-variant leading-relaxed mb-8">
            {author.bio}
          </p>

          <h2 className="text-title-lg font-bold text-on-surface mb-4">Articles by {author.name.split(' ')[0]}</h2>
          <p className="text-body-md text-on-surface-variant mb-8">
            Coming soon — expert articles on {author.specialties.slice(0, 3).join(', ')} and more.
          </p>
        </div>

        <footer className="mt-16 pt-8 border-t border-outline-variant/20">
          <Link
            href="/blog"
            className="text-primary font-bold hover:underline"
          >
            ← Back to Blog
          </Link>
        </footer>
      </article>
    </main>
  )
}