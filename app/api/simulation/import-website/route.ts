import { lookup } from "node:dns/promises"
import { isIP } from "node:net"
import { NextResponse } from "next/server"
import { z } from "zod"
import { isSimulationAuthenticated, unauthorizedResponse } from "@/lib/simulation/auth"

const BodySchema = z.object({ url: z.string().trim().min(4).max(2000) })

const MAX_HTML_BYTES = 3_000_000
const MAX_TEXT_CHARS = 20000
const MAX_IMAGES = 12
const MAX_REDIRECTS = 3
const TIMEOUT_MS = 10000

function isPrivateAddress(address: string): boolean {
  if (isIP(address) === 6) {
    const a = address.toLowerCase()
    if (a === "::1" || a === "::") return true
    if (a.startsWith("fc") || a.startsWith("fd") || a.startsWith("fe80")) return true
    const mapped = a.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
    return mapped ? isPrivateAddress(mapped[1]) : false
  }
  const [a, b] = address.split(".").map(Number)
  return (
    a === 0 ||
    a === 10 ||
    a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    a >= 224
  )
}

async function assertPublicUrl(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Only http and https addresses are supported.")
  if (url.username || url.password) throw new Error("Addresses with credentials aren't supported.")
  const host = url.hostname.replace(/^\[|\]$/g, "")
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("That address isn't publicly reachable.")
  const addresses = isIP(host) ? [{ address: host }] : await lookup(host, { all: true }).catch(() => [])
  if (!addresses.length) throw new Error("Couldn't find that website.")
  if (addresses.some((a) => isPrivateAddress(a.address))) throw new Error("That address isn't publicly reachable.")
}

async function fetchPage(start: URL) {
  let url = start
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublicUrl(url)
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
    })
    if (res.status >= 300 && res.status < 400) {
      const next = res.headers.get("location")
      if (!next) break
      url = new URL(next, url)
      continue
    }
    if (!res.ok) throw new Error(`The website responded with ${res.status}.`)
    const type = res.headers.get("content-type") ?? ""
    if (!type.includes("html")) throw new Error("That address isn't a web page.")
    const reader = res.body?.getReader()
    if (!reader) throw new Error("The website returned an empty page.")
    const chunks: Uint8Array[] = []
    let total = 0
    while (total < MAX_HTML_BYTES) {
      const { done, value } = await reader.read()
      if (done) break
      chunks.push(value)
      total += value.length
    }
    await reader.cancel().catch(() => {})
    return { html: new TextDecoder().decode(Buffer.concat(chunks)), finalUrl: url }
  }
  throw new Error("The website redirected too many times.")
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }
const decode = (s: string) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)
      return Number.isFinite(code) ? String.fromCodePoint(code) : m
    }
    return ENTITIES[e.toLowerCase()] ?? m
  })
const clean = (s: string) => decode(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"))?.slice(2).find(Boolean)
const meta = (html: string, key: string) => {
  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    if ((attr(tag, "property") ?? attr(tag, "name"))?.toLowerCase() === key) return decode(attr(tag, "content") ?? "").trim()
  }
  return ""
}

function extract(html: string, base: URL) {
  const stripped = html
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|iframe|template)\b[\s\S]*?<\/\1>/gi, " ")
  const title = meta(stripped, "og:title") || clean(stripped.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "") || base.hostname
  const description = meta(stripped, "og:description") || meta(stripped, "description")
  const body = (stripped.match(/<main\b[\s\S]*?<\/main>/i) ?? stripped.match(/<body\b[\s\S]*<\/body>/i))?.[0] ?? stripped
  const content = body.replace(/<(nav|footer|header|form|aside)\b[\s\S]*?<\/\1>/gi, " ")

  const seen = new Set<string>()
  const lines: string[] = []
  for (const m of content.matchAll(/<(h[1-4]|p|li|blockquote|td|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const text = clean(m[2])
    if (text.length < 3 || seen.has(text)) continue
    seen.add(text)
    lines.push(m[1].toLowerCase().startsWith("h") ? `\n## ${text}` : m[1].toLowerCase() === "li" ? `- ${text}` : text)
  }
  // Div-and-span heavy builders (Wix, Webflow, page builders) skip semantic tags, so fall back to raw text blocks.
  if (lines.join(" ").length < 300) {
    for (const block of content.split(/<\/?(?:div|section|article|span|a|br|button|td|tr)\b[^>]*>/i)) {
      const text = clean(block)
      if (text.length < 25 || seen.has(text)) continue
      seen.add(text)
      lines.push(text)
    }
  }
  const text = [`# ${title}`, description, ...lines].filter(Boolean).join("\n").slice(0, MAX_TEXT_CHARS)

  const images: { src: string; alt: string }[] = []
  const addImage = (raw: string | undefined, alt = "") => {
    if (!raw || raw.startsWith("data:") || images.length >= MAX_IMAGES) return
    try {
      const src = new URL(decode(raw), base)
      if (src.protocol !== "https:" && src.protocol !== "http:") return
      if (/\.svg(\?|$)|sprite|pixel|tracking|logo-?icon|favicon/i.test(src.pathname)) return
      if (images.some((i) => i.src === src.href)) return
      images.push({ src: src.href, alt })
    } catch {}
  }
  addImage(meta(stripped, "og:image") || meta(stripped, "twitter:image"), title)
  for (const tag of content.match(/<img\b[^>]*>/gi) ?? []) {
    const width = Number(attr(tag, "width"))
    if (width && width < 120) continue
    const srcset = attr(tag, "srcset")?.split(",").pop()?.trim().split(/\s+/)[0]
    addImage(attr(tag, "src") ?? attr(tag, "data-src") ?? srcset, decode(attr(tag, "alt") ?? ""))
  }

  return { name: title.slice(0, 200), text, images }
}

export async function POST(request: Request) {
  if (!(await isSimulationAuthenticated())) return unauthorizedResponse()
  const parsed = BodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: "Enter a website address." }, { status: 400 })

  let url: URL
  try {
    url = new URL(/^https?:\/\//i.test(parsed.data.url) ? parsed.data.url : `https://${parsed.data.url}`)
  } catch {
    return NextResponse.json({ error: "That doesn't look like a website address." }, { status: 400 })
  }

  try {
    await assertPublicUrl(url)
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "That address isn't publicly reachable." }, { status: 400 })
  }

  let direct: ImportResult | null = null
  let directError: unknown = null
  try {
    const { html, finalUrl } = await fetchPage(url)
    direct = { ...extract(html, finalUrl), url: finalUrl.href }
  } catch (e) {
    directError = e
  }

  if (direct && !looksBlocked(direct) && direct.text.length >= MIN_GOOD_TEXT) return NextResponse.json(direct)

  // JavaScript-rendered or bot-filtered pages: retry through a reader that renders the page in a real browser.
  const rendered = await fetchRendered(url).catch(() => null)
  const candidates = [rendered, direct].filter((r): r is ImportResult => !!r && !looksBlocked(r))
  const best = candidates.sort((a, b) => b.text.length - a.text.length)[0]
  if (best && (best.text.length >= 40 || best.images.length)) return NextResponse.json(best)

  if ((rendered && looksBlocked(rendered)) || (direct && looksBlocked(direct))) {
    return NextResponse.json(
      { error: "That website blocks automated readers (CAPTCHA or bot check). Paste its text into the brief instead." },
      { status: 422 },
    )
  }
  if (direct || rendered) {
    return NextResponse.json({ error: "Couldn't find readable content on that page." }, { status: 422 })
  }
  const message =
    directError instanceof Error && directError.name === "TimeoutError"
      ? "The website took too long to respond."
      : directError instanceof Error && !/fetch failed/i.test(directError.message)
        ? directError.message
        : "Couldn't reach that website."
  return NextResponse.json({ error: message }, { status: 502 })
}

type ImportResult = { name: string; text: string; images: { src: string; alt: string }[]; url: string }

const MIN_GOOD_TEXT = 400
const BLOCK_PATTERN =
  /robot challenge|just a moment|attention required|access denied|checking (the )?(site|your browser)|verify you are human|are you a robot|captcha|you've been blocked|blocked by network security|enable javascript and cookies/i

function looksBlocked(r: ImportResult) {
  return BLOCK_PATTERN.test(r.name) || (r.text.length < 1500 && BLOCK_PATTERN.test(r.text))
}

async function fetchRendered(url: URL): Promise<ImportResult | null> {
  const res = await fetch(`https://r.jina.ai/${url.href}`, {
    signal: AbortSignal.timeout(25000),
    headers: { Accept: "application/json", "X-Return-Format": "markdown" },
  })
  if (!res.ok) return null
  const json = (await res.json().catch(() => null)) as {
    data?: { title?: string; description?: string; url?: string; content?: string }
  } | null
  const data = json?.data
  if (!data?.content) return null

  const finalUrl = (() => {
    try {
      return new URL(data.url || url.href)
    } catch {
      return url
    }
  })()

  const images: { src: string; alt: string }[] = []
  for (const m of data.content.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g)) {
    if (images.length >= MAX_IMAGES) break
    if (/\.svg(\?|$)|sprite|pixel|tracking|favicon/i.test(m[2]) || images.some((i) => i.src === m[2])) continue
    images.push({ src: m[2], alt: m[1].replace(/^Image \d+:?\s*/i, "").trim() })
  }

  const body = data.content
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "## ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
  const title = (data.title || finalUrl.hostname).trim()
  const text = [`# ${title}`, data.description?.trim(), body].filter(Boolean).join("\n").slice(0, MAX_TEXT_CHARS)
  return { name: title.slice(0, 200), text, images, url: finalUrl.href }
}
