/**
 * Renders a JSON-LD structured data block.
 * Used to give Google rich results and AI search engines (ChatGPT, Perplexity,
 * Gemini, etc.) precise, machine-readable context about the page.
 *
 * Uses a plain <script> tag (the Next.js App Router recommended approach for
 * JSON-LD) so the markup is present in the server-rendered HTML for crawlers.
 */
export function JsonLd({ id, data }: { id: string; data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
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
  telephone: "+1-615-866-4131",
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

/**
 * FAQPage schema mirroring the on-page FAQ. Plain-text answers only, as required
 * by schema.org / Google rich results and consumed by AI answer engines.
 */
export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is a Pallet Shuttle high density storage rack system?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A fully automated Pallet Shuttle high density storage rack system consists of pallet rack components combined with running rails for robots that store and retrieve pallets within the rack structure.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a 2D and 4D Pallet Shuttle system?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 2D Pallet Shuttle is a manually transferred shuttle cart that a forklift operator moves between different SKU lanes. A 4D Pallet Shuttle system travels in 4 directions, so the shuttle stays in the system and moves between lanes and levels without a forklift operator interfacing.",
      },
    },
    {
      "@type": "Question",
      name: "What is the budget cost of a Pallet Shuttle System?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pricing varies depending on seismic zone, storage height, and throughput. Use our online Storage and Budget Calculator to get an estimate for your project.",
      },
    },
    {
      "@type": "Question",
      name: "What are autonomous robots?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Autonomous robots are machines equipped with sensors, processors, and AI algorithms that enable them to operate and make decisions without constant human intervention. They can navigate their environment, perform tasks, and adapt to changes autonomously.",
      },
    },
    {
      "@type": "Question",
      name: "What are the typical applications of autonomous robots?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Autonomous robots have a wide range of applications, including warehouse automation, material handling, agriculture, surveillance, exploration, delivery services, and manufacturing processes.",
      },
    },
    {
      "@type": "Question",
      name: "What are the benefits of using a density storage rack?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The main benefits of using a density storage rack include increased storage capacity, improved organization, reduced footprint, and better inventory management. These racks are particularly useful in warehouses and distribution centers where space optimization is critical.",
      },
    },
  ],
}

/**
 * Helper to build a Product schema for a product/solution page. Manufactured by
 * the organization. Gives Google and AI engines clear product context.
 */
export function productSchema(p: {
  name: string
  description: string
  path: string
  image: string
  category?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    url: `${SITE_URL}${p.path}`,
    image: `${SITE_URL}${p.image}`,
    category: p.category ?? "Warehouse Automation",
    brand: { "@type": "Brand", name: "Pallet Shuttle Automation" },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
  }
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
