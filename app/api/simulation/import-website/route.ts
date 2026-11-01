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
      headers: { "User-Agent": "Mozilla/5.0 (compatible; PalletShuttlePageImporter/1.0)", Accept: "text/html,application/xhtml+xml" },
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
    const { html, finalUrl } = await fetchPage(url)
    const result = extract(html, finalUrl)
    if (result.text.length < 40 && !result.images.length) {
      return NextResponse.json({ error: "Couldn't find readable content on that page." }, { status: 422 })
    }
    return NextResponse.json({ ...result, url: finalUrl.href })
  } catch (e) {
    const message =
      e instanceof Error && e.name === "TimeoutError"
        ? "The website took too long to respond."
        : e instanceof Error && !/fetch failed/i.test(e.message)
          ? e.message
          : "Couldn't reach that website."
    return NextResponse.json({ error: message }, { status: 502 })
  }
}
