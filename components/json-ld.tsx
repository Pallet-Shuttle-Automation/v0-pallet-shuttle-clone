import Script from "next/script"

/**
 * Renders a JSON-LD structured data block.
 * Used to give Google rich results and AI search engines (ChatGPT, Perplexity,
 * Gemini, etc.) precise, machine-readable context about the page.
 */
export function JsonLd({ id, data }: { id: string; data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <Script
      id={id}
      type="application/ld+json"
      strategy="beforeInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export const SITE_URL = "https://palletshuttle.com"

/** Site-wide Organization schema. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Pallet Shuttle Automation, LLC",
  alternateName: "Pallet Shuttle Automation",
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description:
    "Pallet Shuttle Automation designs and integrates 4D fully and semi automated Pallet Shuttle systems, FORK-iT autonomous forklifts (AGVs/AMRs), PiK-PODS goods-to-person robots, and TRAK-iT warehouse control software for high-density, dock-to-stock warehouse automation.",
  telephone: "+1-615-488-9934",
  sameAs: [
    "https://www.linkedin.com/company/pallet-shuttle-automation",
    "https://twitter.com/palletshuttle",
    "https://www.youtube.com/@palletshuttle",
  ],
}

/** Site-wide WebSite schema with search action. */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Pallet Shuttle Automation",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-US",
}

/** Helper to build a BreadcrumbList schema from an ordered list of crumbs. */
export function breadcrumbSchema(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path}`,
    })),
  }
}
