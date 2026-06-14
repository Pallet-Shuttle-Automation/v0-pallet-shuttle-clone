import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Explicitly welcome AI answer-engine crawlers in addition to traditional
  // search bots, since we rely on both Google and AI search for discovery.
  const aiUserAgents = [
    'GPTBot', // OpenAI training crawler
    'OAI-SearchBot', // ChatGPT search
    'ChatGPT-User', // ChatGPT browsing
    'ClaudeBot', // Anthropic crawler
    'Claude-Web',
    'anthropic-ai',
    'PerplexityBot', // Perplexity
    'Perplexity-User',
    'Google-Extended', // Gemini / Vertex AI
    'Applebot-Extended', // Apple Intelligence
    'Amazonbot',
    'Bytespider',
    'CCBot', // Common Crawl (feeds many LLMs)
    'cohere-ai',
    'DuckAssistBot',
    'meta-externalagent', // Meta AI
  ]

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/'],
      },
      ...aiUserAgents.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: ['/api/'],
      })),
    ],
    sitemap: 'https://palletshuttle.com/sitemap.xml',
    host: 'https://palletshuttle.com',
  }
}
