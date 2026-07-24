import { SITE } from '@/constants/site'
import { profile, socials } from '@/data'

/**
 * Seo — document metadata. React 19 hoists <title>/<meta>/<link> to <head>.
 * Includes Open Graph, Twitter cards, and Person JSON-LD for rich results.
 */
export function Seo() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    url: SITE.url,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nagpur',
      addressRegion: 'MH',
      addressCountry: 'IN',
    },
    sameAs: socials
      .filter((s) => s.href.startsWith('http'))
      .map((s) => s.href),
    knowsAbout: SITE.keywords,
  }

  return (
    <>
      <title>{SITE.title}</title>
      <meta name="description" content={SITE.description} />
      <meta name="keywords" content={SITE.keywords.join(', ')} />
      <meta name="author" content={profile.name} />
      <link rel="canonical" href={SITE.url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={SITE.title} />
      <meta property="og:description" content={SITE.description} />
      <meta property="og:url" content={SITE.url} />
      <meta property="og:image" content={`${SITE.url}${SITE.ogImage}`} />
      <meta property="og:locale" content={SITE.locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SITE.title} />
      <meta name="twitter:description" content={SITE.description} />
      <meta name="twitter:image" content={`${SITE.url}${SITE.ogImage}`} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </>
  )
}
