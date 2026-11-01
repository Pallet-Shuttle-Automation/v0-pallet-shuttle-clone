"use client"

import { useMemo, useRef, useState, type DragEvent } from "react"
import { FileText, Globe, ImageIcon, Paperclip, Plus, Sparkles, Video, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SlideStage } from "./slide-stage"
import { uploadMedia } from "@/lib/simulation/import"
import {
  MAX_PAGE_FILES,
  MAX_PAGE_VISUALS,
  renderPage,
  type PageDraft,
  type PageMedia,
} from "@/lib/simulation/layouts"
import type { Slide } from "@/lib/simulation/types"
import { cn } from "@/lib/utils"

type Layout = PageDraft["layout"]
type Attachment = PageMedia & { id: string; status: "uploading" | "ready" | "error"; preview?: string }

const LAYOUTS: { value: Layout; label: string }[] = [
  { value: "bullets", label: "Heading and points" },
  { value: "title", label: "Title page" },
  { value: "statement", label: "Big statement" },
  { value: "closing", label: "Closing / call to action" },
]

const MEDIA_ACCEPT =
  "image/*,video/mp4,video/webm,video/quicktime,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.md,.zip"
const SOURCE_ACCEPT = ".txt,.md,.csv,text/plain,text/markdown,text/csv"
const MAX_SOURCE_CHARS = 20000

const kindOf = (f: File): PageMedia["kind"] =>
  f.type.startsWith("image/") ? "image" : f.type.startsWith("video/") ? "video" : "file"

const toLines = (body: string) =>
  body
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 6)

const KindIcon = ({ kind }: { kind: PageMedia["kind"] }) =>
  kind === "image" ? <ImageIcon aria-hidden="true" /> : kind === "video" ? <Video aria-hidden="true" /> : <FileText aria-hidden="true" />

const VIDEO_EXT = /\.(mp4|webm|mov|m4v)(\?|#|$)/i
const FILE_EXT = /\.(pdf|docx?|xlsx?|pptx?|txt|csv|md|zip)(\?|#|$)/i

function parseWebUrl(raw: string): { url: URL; kind: PageMedia["kind"] } | null {
  try {
    const url = new URL(raw.trim())
    if (url.protocol !== "https:" && url.protocol !== "http:") return null
    const kind = VIDEO_EXT.test(url.pathname) ? "video" : FILE_EXT.test(url.pathname) ? "file" : "image"
    return { url, kind }
  } catch {
    return null
  }
}

export function PageWriter({
  ensureSlug,
  aspect,
  pageNumber,
  disabled,
  onAdd,
  heading = "Write a page",
  addLabel = "Add page to deck",
}: {
  ensureSlug: () => Promise<string>
  aspect: number
  pageNumber?: number
  disabled: boolean
  onAdd: (slide: Slide) => Promise<boolean>
  heading?: string
  addLabel?: string
}) {
  const [webUrl, setWebUrl] = useState("")
  const [layout, setLayout] = useState<Layout>("bullets")
  const [kicker, setKicker] = useState("")
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [brief, setBrief] = useState("")
  const [source, setSource] = useState<{ name: string; text: string; web?: boolean } | null>(null)
  const [siteUrl, setSiteUrl] = useState("")
  const [importing, setImporting] = useState(false)
  const [siteImages, setSiteImages] = useState<{ src: string; alt: string }[]>([])
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [drafting, setDrafting] = useState(false)
  const [adding, setAdding] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const mediaRef = useRef<HTMLInputElement>(null)
  const sourceRef = useRef<HTMLInputElement>(null)

  const draft: PageDraft = { layout, kicker, title, body: toLines(body) }
  const media = attachments.filter((a) => a.status !== "error").map((a) => ({ ...a, src: a.preview ?? a.src }))
  const preview = useMemo(
    () => renderPage(draft, media, "preview"),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layout, kicker, title, body, attachments],
  )

  const uploading = attachments.some((a) => a.status === "uploading")
  const visualCount = attachments.filter((a) => a.kind !== "file").length
  const fileCount = attachments.length - visualCount

  async function addAttachments(list: FileList | File[] | null) {
    if (!list?.length) return
    setError(null)
    let visuals = visualCount
    let files = fileCount
    const accepted: { file: File; item: Attachment }[] = []
    for (const file of Array.from(list)) {
      const kind = kindOf(file)
      if (kind === "file" ? files >= MAX_PAGE_FILES : visuals >= MAX_PAGE_VISUALS) {
        setError(`A page holds up to ${MAX_PAGE_VISUALS} images or videos and ${MAX_PAGE_FILES} files.`)
        continue
      }
      if (kind === "file") files++
      else visuals++
      accepted.push({
        file,
        item: {
          id: crypto.randomUUID(),
          kind,
          name: file.name,
          size: file.size,
          src: "",
          status: "uploading",
          preview: kind === "file" ? undefined : URL.createObjectURL(file),
        },
      })
    }
    setAttachments((prev) => [...prev, ...accepted.map((a) => a.item)])
    if (!accepted.length) return

    let slug: string
    try {
      slug = await ensureSlug()
    } catch {
      const ids = new Set(accepted.map((a) => a.item.id))
      setAttachments((prev) => prev.map((a) => (ids.has(a.id) ? { ...a, status: "error" } : a)))
      setError("Couldn't prepare storage for uploads. Try again.")
      return
    }

    await Promise.all(
      accepted.map(async ({ file, item }) => {
        try {
          const src = await uploadMedia(slug, file, file.name, file.type || "application/octet-stream")
          setAttachments((prev) => prev.map((a) => (a.id === item.id ? { ...a, src, status: "ready" } : a)))
        } catch {
          setAttachments((prev) => prev.map((a) => (a.id === item.id ? { ...a, status: "error" } : a)))
          setError(`Couldn't upload ${file.name}. Check the file type and try again.`)
        }
      }),
    )
  }

  function addFromWeb() {
    const parsed = parseWebUrl(webUrl)
    if (!parsed) {
      setError("Enter a full web address starting with https://")
      return
    }
    const { url, kind } = parsed
    if (kind === "file" ? fileCount >= MAX_PAGE_FILES : visualCount >= MAX_PAGE_VISUALS) {
      setError(`A page holds up to ${MAX_PAGE_VISUALS} images or videos and ${MAX_PAGE_FILES} files.`)
      return
    }
    const name = decodeURIComponent(url.pathname.split("/").filter(Boolean).pop() || url.hostname)
    setError(null)
    setAttachments((prev) => [...prev, { id: crypto.randomUUID(), kind, name, src: url.href, status: "ready" }])
    setWebUrl("")
  }

  function removeAttachment(id: string) {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id)
      if (target?.preview) URL.revokeObjectURL(target.preview)
      return prev.filter((a) => a.id !== id)
    })
  }

  async function loadSource(file: File | undefined) {
    if (!file) return
    const text = await file.text()
    setSource({ name: file.name, text: text.slice(0, MAX_SOURCE_CHARS) })
    if (text.length > MAX_SOURCE_CHARS) setError(`Only the first ${MAX_SOURCE_CHARS.toLocaleString()} characters of ${file.name} will be used.`)
  }

  async function importWebsite() {
    if (!siteUrl.trim() || importing) return
    setError(null)
    setImporting(true)
    try {
      const res = await fetch("/api/simulation/import-website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: siteUrl }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error ?? "Couldn't import that website.")
      setSource({ name: data.name, text: data.text, web: true })
      setSiteImages(data.images ?? [])
      setSiteUrl("")
      if (!brief.trim()) setBrief(`Summarise the key points from ${data.name} for this page.`)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Couldn't import that website.")
    } finally {
      setImporting(false)
    }
  }

  function embedSiteImage(img: { src: string; alt: string }) {
    if (visualCount >= MAX_PAGE_VISUALS) {
      setError(`A page holds up to ${MAX_PAGE_VISUALS} images or videos and ${MAX_PAGE_FILES} files.`)
      return
    }
    const name = img.alt || decodeURIComponent(new URL(img.src).pathname.split("/").pop() || "Web image")
    setError(null)
    setAttachments((prev) => [...prev, { id: crypto.randomUUID(), kind: "image", name, src: img.src, status: "ready" }])
  }

  function clearSource() {
    setSource(null)
    setSiteImages([])
  }

  async function draftWithAI() {
    setError(null)
    setDrafting(true)
    try {
      const slug = await ensureSlug()
      const res = await fetch(`/api/simulation/presentations/${slug}/write-page`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brief,
          layout,
          reference: source ? { name: source.name, text: source.text } : null,
          current: title.trim() ? { kicker, title, body: draft.body } : null,
          media: attachments.filter((a) => a.status !== "error").map(({ kind, name }) => ({ kind, name })),
        }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok) throw new Error(data?.error ?? "AI couldn't write this page.")
      const result = data as PageDraft
      setLayout(result.layout)
      setKicker(result.kicker)
      setTitle(result.title)
      setBody(result.body.join("\n"))
    } catch (e) {
      setError(e instanceof Error ? e.message : "AI couldn't write this page.")
    } finally {
      setDrafting(false)
    }
  }

  function reset() {
    attachments.forEach((a) => a.preview && URL.revokeObjectURL(a.preview))
    setKicker("")
    setTitle("")
    setBody("")
    setBrief("")
    setSource(null)
    setSiteImages([])
    setAttachments([])
    setError(null)
  }

  async function addPage() {
    setAdding(true)
    setError(null)
    const ready = attachments.filter((a) => a.status === "ready").map(({ kind, src, name, size }) => ({ kind, src, name, size }))
    const slide = renderPage(draft, ready, `page-${Date.now().toString(36)}`)
    const ok = await onAdd(slide)
    setAdding(false)
    if (ok) reset()
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    if (!disabled) void addAttachments(e.dataTransfer.files)
  }

  const canDraft = brief.trim().length >= 5 && !drafting && !disabled
  const canAdd = title.trim().length > 0 && !uploading && !adding && !drafting && !disabled

  return (
    <section aria-labelledby="writer-heading" className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 id="writer-heading" className="font-semibold text-foreground">{heading}</h2>
        {pageNumber !== undefined && <span className="font-mono text-xs text-muted-foreground">{`Page ${pageNumber}`}</span>}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-lg border border-border bg-card p-4 sm:p-5 lg:grid-cols-5">
        <div className="flex flex-col gap-5 lg:col-span-3">
          <fieldset className="flex flex-col gap-3 rounded-md border border-border bg-background/40 p-3" disabled={disabled}>
            <legend className="flex items-center gap-1.5 px-1 text-sm font-medium text-card-foreground">
              <Sparkles className="size-4 text-primary" aria-hidden="true" /> Draft with AI
            </legend>
            <Label htmlFor="page-brief" className="sr-only">What should this page say?</Label>
            <Textarea
              id="page-brief"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
              maxLength={4000}
              rows={3}
              placeholder="e.g. Explain how the shuttle handles cold-store pallets at -25°C and why it beats drive-in racking."
              className="bg-background"
            />
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" onClick={draftWithAI} disabled={!canDraft}>
                {drafting ? <Spinner /> : <Sparkles aria-hidden="true" />}
                {title.trim() ? "Rewrite page" : "Write page"}
              </Button>
              {source ? (
                <span className="inline-flex max-w-full items-center gap-1 rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
                  {source.web ? <Globe className="size-3.5 shrink-0" aria-hidden="true" /> : <FileText className="size-3.5 shrink-0" aria-hidden="true" />}
                  <span className="max-w-56 truncate">{source.name}</span>
                  <button type="button" onClick={clearSource} className="rounded p-0.5 hover:text-foreground" aria-label={`Remove source ${source.name}`}>
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </span>
              ) : (
                <Button type="button" variant="ghost" size="sm" onClick={() => sourceRef.current?.click()}>
                  <Paperclip aria-hidden="true" /> Add source notes
                </Button>
              )}
              <input
                ref={sourceRef}
                type="file"
                accept={SOURCE_ACCEPT}
                className="sr-only"
                tabIndex={-1}
                aria-label="Upload source notes as a text, markdown or CSV file"
                onChange={(e) => {
                  void loadSource(e.target.files?.[0])
                  e.target.value = ""
                }}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="page-site-url" className="text-xs text-muted-foreground">Use content from a website</Label>
              <div className="flex gap-2">
                <Input
                  id="page-site-url"
                  type="url"
                  inputMode="url"
                  value={siteUrl}
                  onChange={(e) => setSiteUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter" || e.nativeEvent.isComposing || e.keyCode === 229) return
                    e.preventDefault()
                    void importWebsite()
                  }}
                  placeholder="https://example.com/product-page"
                  className="bg-background"
                />
                <Button type="button" variant="outline" onClick={importWebsite} disabled={importing || !siteUrl.trim()}>
                  {importing ? <Spinner /> : <Globe aria-hidden="true" />}
                  Import
                </Button>
              </div>
            </div>
            {siteImages.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <p className="text-xs text-muted-foreground">Images from the site. Click to embed.</p>
                <ul className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                  {siteImages.map((img) => {
                    const added = attachments.some((a) => a.src === img.src)
                    return (
                      <li key={img.src}>
                        <button
                          type="button"
                          onClick={() => embedSiteImage(img)}
                          disabled={added}
                          aria-label={added ? `${img.alt || "Image"} embedded` : `Embed ${img.alt || "image"}`}
                          className={cn(
                            "relative block aspect-square w-full overflow-hidden rounded-md border border-border bg-muted transition hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            added && "border-primary opacity-60",
                          )}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={img.src} alt="" loading="lazy" referrerPolicy="no-referrer" className="size-full object-cover" />
                          {!added && (
                            <span className="absolute bottom-1 right-1 rounded bg-background/80 p-0.5 text-foreground">
                              <Plus className="size-3" aria-hidden="true" />
                            </span>
                          )}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
            <p className="text-xs leading-relaxed text-muted-foreground">
              AI fills in the fields below using your brief, any source notes or website, and the attachments. Edit anything afterwards.
            </p>
          </fieldset>

          <fieldset className="grid grid-cols-1 gap-4 sm:grid-cols-2" disabled={disabled}>
            <legend className="sr-only">Page content</legend>
            <div className="flex flex-col gap-2">
              <Label htmlFor="page-layout">Layout</Label>
              <Select value={layout} onValueChange={(v) => setLayout(v as Layout)} disabled={disabled}>
                <SelectTrigger id="page-layout" className="w-full bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {LAYOUTS.map((l) => (
                    <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="page-kicker">Eyebrow</Label>
              <Input id="page-kicker" value={kicker} onChange={(e) => setKicker(e.target.value)} maxLength={40} placeholder="Cold storage" className="bg-background" />
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="page-title">Heading</Label>
              <Input id="page-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={90} placeholder="Built for -25°C" className="bg-background" />
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="page-body">{layout === "bullets" ? "Points (one per line, up to 6)" : "Supporting text"}</Label>
              <Textarea id="page-body" value={body} onChange={(e) => setBody(e.target.value)} rows={5} maxLength={1400} className="bg-background" />
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium text-card-foreground">Embed media and files</span>
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={cn(
                "flex flex-col gap-3 rounded-md border-2 border-dashed p-3 transition-colors",
                dragging ? "border-accent bg-accent/10" : "border-border",
              )}
            >
              {attachments.length > 0 && (
                <ul className="flex flex-col gap-2">
                  {attachments.map((a) => (
                    <li key={a.id} className="flex items-center gap-3 rounded-md bg-muted/50 p-2 text-sm">
                      <span className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded bg-background text-muted-foreground [&_svg]:size-4">
                        {a.kind === "image" && a.preview ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={a.preview} alt="" className="size-full object-cover" />
                        ) : (
                          <KindIcon kind={a.kind} />
                        )}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-card-foreground">{a.name}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {a.status === "uploading" ? (
                          <span className="inline-flex items-center gap-1"><Spinner className="size-3" /> Uploading</span>
                        ) : a.status === "error" ? (
                          <span className="text-destructive">Failed</span>
                        ) : (
                          a.kind
                        )}
                      </span>
                      <Button type="button" variant="ghost" size="icon" className="size-8" onClick={() => removeAttachment(a.id)} aria-label={`Remove ${a.name}`}>
                        <X aria-hidden="true" />
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" variant="outline" size="sm" onClick={() => mediaRef.current?.click()} disabled={disabled}>
                  <Paperclip aria-hidden="true" /> Attach
                </Button>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {`Drop up to ${MAX_PAGE_VISUALS} images or videos and ${MAX_PAGE_FILES} files (PDF, Word, Excel…). Files show as cards viewers can open.`}
                </p>
              </div>
              <div className="flex flex-col gap-2 border-t border-border pt-3">
                <Label htmlFor="page-web-url" className="text-xs font-medium text-muted-foreground">
                  Or embed a graphic, video or PDF from the web
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="page-web-url"
                    type="url"
                    inputMode="url"
                    value={webUrl}
                    onChange={(e) => setWebUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" || e.nativeEvent.isComposing || e.keyCode === 229) return
                      e.preventDefault()
                      addFromWeb()
                    }}
                    placeholder="https://example.com/diagram.png"
                    disabled={disabled}
                    className="bg-background"
                  />
                  <Button type="button" variant="outline" onClick={addFromWeb} disabled={disabled || !webUrl.trim()}>
                    Embed
                  </Button>
                </div>
              </div>
              <input
                ref={mediaRef}
                type="file"
                multiple
                accept={MEDIA_ACCEPT}
                className="sr-only"
                tabIndex={-1}
                aria-label="Attach images, videos or files to this page"
                onChange={(e) => {
                  void addAttachments(e.target.files)
                  e.target.value = ""
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-2">
          <div className="flex flex-col gap-3 lg:sticky lg:top-6">
            <span className="text-sm font-medium text-card-foreground">Preview</span>
            <div className="overflow-hidden rounded-md border border-border bg-stage">
              <SlideStage slide={preview} aspect={aspect} mode="thumb" />
            </div>
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            <div className="flex flex-wrap gap-2">
              <Button type="button" onClick={addPage} disabled={!canAdd} className="flex-1">
                {adding ? <Spinner /> : <Plus aria-hidden="true" />} {addLabel}
              </Button>
              <Button type="button" variant="outline" onClick={reset} disabled={adding || drafting}>Clear</Button>
            </div>
            {disabled && <p className="text-xs text-muted-foreground">Paused while AI writes the presentation.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
