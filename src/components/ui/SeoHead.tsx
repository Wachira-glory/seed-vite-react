import { Helmet } from 'react-helmet-async'

interface SeoHeadProps {
  title: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
}

export function SeoHead({
  title,
  description = 'Stack Demo - Realtime Frontend Architecture',
  keywords = 'finance, nse, stock market, realtime, dashboard',
  image = '/assets/vite.svg', // Default image
  url = typeof window !== 'undefined' ? window.location.href : '',
  type = 'website'
}: SeoHeadProps) {
  const siteTitle = `${title} | Stack Demo`

  return (
    <Helmet>
      {/* Basic Metadata */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={url} />
      <meta property="twitter:title" content={siteTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={image} />
    </Helmet>
  )
}
