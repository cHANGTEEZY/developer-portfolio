import { siteJsonLd } from "@/lib/site"

export default function JsonLd({ data }: { data?: unknown }) {
  const payload = data ?? siteJsonLd()
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  )
}
