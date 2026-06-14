import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://palletshuttle.com'
  
  // Static pages
  const staticPages = [
    '',
    '/about-us',
    '/shuttles',
    '/fork-it',
    '/applications',
    '/trak-it',
    '/pallet-solutions',
    '/financing',
    '/affiliates',
    '/warehouse-storage-calculator',
    '/contact',
    '/news',
    '/privacy',
    '/terms',
    '/global-services',
  ]

  // News article slugs
  const articleSlugs = [
    'take-this-job-and-fork-it-embracing-innovation',
    'reduce-redundant-forklift-costs-with-amrs-and-agvs',
    '10-clear-signs-its-time-to-automate-your-warehouse',
    'what-is-a-2d-semi-automated-pallet-shuttle',
    'enhancing-e-commerce-fulfillment-using-asrs-automated-solutions',
    'pallet-shuttle-automation-high-density-storage-solutions',
    'lowering-labor-costs-for-the-modern-warehouse-with-vision-based-agvs',
    'future-automation-for-smarter-warehousing',
    'smart-storage-decisions-how-pallet-flow-and-pallet-shuttle-compare',
    'unlock-more-storage-and-efficiency-with-a-high-density-pallet-shuttle-system',
    'push-back-racking-or-pallet-shuttle-systems-how-to-choose',
    'pallet-shuttle-or-drive-in-racking-how-to-choose',
    'how-to-choose-the-right-automated-storage-system',
    'take-this-job-and-fork-it',
    'augmented-reality-the-future-of-training',
  ]

  const staticSitemap: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : path === '/contact' ? 0.9 : 0.8,
  }))

  const articleSitemap: MetadataRoute.Sitemap = articleSlugs.map((slug) => ({
    url: `${baseUrl}/news/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticSitemap, ...articleSitemap]
}
