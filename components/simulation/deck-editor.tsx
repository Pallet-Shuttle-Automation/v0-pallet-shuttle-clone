"use client"

import { useRef, useState, type DragEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import useSWR from "swr"
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ExternalLink,
  EyeOff,
  FileUp,
  Globe,
  Sparkles,
  Trash2,
  TriangleAlert,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { SlideStage } from "./slide-stage"
import { PageWriter } from "./page-writer"
import { SlideAiEditor } from "./slide-ai-editor"
import { CopyLinkButton } from "./copy-link-button"
import { importFiles, type ImportProgress } from "@/lib/simulation/import"
import {
  generationState,
  isPublished,
  viewerPath,
  type Presentation,
  type PresentationUpdate,
} from "@/lib/simulation/types"
import { cn } from "@/lib/utils"

const ACCEPT = ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation,image/*,video/mp4,video/webm,video/quicktime"

const ASPECTS = [
  { label: "16:9 widescreen", value: 16 / 9 },
  { label: "4:3 standard", value: 4 / 3 },
  { label: "1:1 square", value: 1 },
]

const fetcher = async (url: string) => {
  const r = await fetch(url, { cache: "no-store" })
  if (!r.ok) throw new Error(r.status === 404 ? "Presentation not found" : "Could not load presentation")
  return (await r.json()) as Presentation
}

const toUpdate = (p: Presentation): PresentationUpdate => ({
  title: p.title,
  aspect: p.aspect,
  interval: p.interval,
  transition: p.transition,
  slides: p.slides,
})

export function DeckEditor({ slug }: { slug: string }) {
  const router = useRouter()
  const key = `/api/simulation/presentations/${slug}`
  const { data: deck, error, mutate } = useSWR(key, fetcher, {
    revalidateOnFocus: false,
    refreshInterval: (data) => (generationState(data?.generation) === "running" ? 2500 : 0),
  })
  const [publishing, setPublishing] = useState(false)
  const [progress, setProgress] = useState<ImportProgress | null>(null)
  const [warnings, setWarnings] = useState<string[]>([])
  const [saveError, setSaveError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function save(next: Presentation) {
    setSaveError(null)
    try {
      await mutate(
        async () => {
          const res = await fetch(key, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(toUpdate(next)),
          })
          if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? "Save failed")
          return (await res.json()) as Presentation
        },
        { optimisticData: next, rollbackOnError: true, revalidate: false },
      )
      return true
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Save failed")
      return false
    }
  }

  async function setPublished(published: boolean) {
    setSaveError(null)
    setPublishing(true)
    try {
      const res = await fetch(`${key}/publish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published }),
      })
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? "Publish failed")
      await mutate((await res.json()) as Presentation, { revalidate: false })
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Publish failed")
    } finally {
      setPublishing(false)
    }
  }

  async function handleFiles(list: FileList | File[] | null) {
    if (!deck || !list?.length || progress) return
    setWarnings([])
    setSaveError(null)
    try {
      const result = await importFiles(slug, Array.from(list), setProgress)
      setWarnings(result.warnings)
      if (result.slides.length) {
        setProgress({ label: "Saving presentation", done: 1, total: 1 })
        await save({
          ...deck,
          aspect: deck.slides.length === 0 && result.aspect ? result.aspect : deck.aspect,
          slides: [...deck.slides, ...result.slides],
        })
      }
    } catch (e) {
      setSaveError(e instanceof Error ? e.message : "Import failed")
    } finally {
      setProgress(null)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    void handleFiles(e.dataTransfer.files)
  }

  if (error) {
    return (
      <div className="flex flex-col items-start gap-4 py-12">
        <p role="alert" className="text-destructive">{error.message}</p>
        <Button asChild variant="outline">
          <Link href="/simulation/slides"><ArrowLeft aria-hidden="true" /> All presentations</Link>
        </Button>
      </div>
    )
  }
  if (!deck) {
    return (
      <div className="flex items-center gap-2 py-12 text-muted-foreground">
        <Spinner /> Loading presentation…
      </div>
    )
  }

  const move = (from: number, to: number) => {
    if (to < 0 || to >= deck.slides.length) return
    const slides = [...deck.slides]
    const [s] = slides.splice(from, 1)
    slides.splice(to, 0, s)
    void save({ ...deck, slides })
  }

  const genState = generationState(deck.generation)
  const generating = genState === "running"
  const published = isPublished(deck)
  const busy = !!progress || generating
  const pct = progress && progress.total ? Math.round((progress.done / progress.total) * 100) : 0
  const gen = deck.generation
  const genPct = gen && gen.total ? Math.round((gen.done / gen.total) * 100) : 0

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          href="/simulation/slides"
          className="inline-flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" /> All presentations
        </Link>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground text-balance sm:text-3xl">{deck.title}</h1>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-medium",
                  published ? "bg-secondary text-secondary-foreground" : "border border-border text-muted-foreground",
                )}
              >
                {published ? "Published" : "Draft"}
              </span>
            </div>
            <p className="break-all font-mono text-xs text-muted-foreground">{viewerPath(deck.slug)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {published ? (
              <Button variant="outline" onClick={() => setPublished(false)} disabled={publishing}>
                {publishing ? <Spinner /> : <EyeOff aria-hidden="true" />} Unpublish
              </Button>
            ) : (
              <Button
                onClick={() => setPublished(true)}
                disabled={publishing || generating || deck.slides.length === 0}
              >
                {publishing ? <Spinner /> : <Globe aria-hidden="true" />} Publish
              </Button>
            )}
            <CopyLinkButton path={viewerPath(deck.slug)} />
            <Button asChild variant="outline">
              <a href={viewerPath(deck.slug)} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" /> Open viewer
              </a>
            </Button>
          </div>
        </div>
        {!published && !generating && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            Drafts are only visible to signed-in users. Publish to make the viewer link work for everyone.
          </p>
        )}
      </div>

      {gen && genState !== "done" && (
        <section
          aria-live="polite"
          className={cn(
            "flex flex-col gap-3 rounded-lg border p-4 sm:p-5",
            generating ? "border-primary/40 bg-card" : "border-destructive/50 bg-card",
          )}
        >
          {generating ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <p className="flex items-center gap-2 font-medium text-card-foreground">
                  <Sparkles className="size-4 text-primary" aria-hidden="true" />
                  {gen.done === 0 ? "Planning the outline…" : `Writing slide ${Math.min(gen.done + 1, gen.total)} of ${gen.total}…`}
                </p>
                <span className="font-mono text-xs text-muted-foreground">{`${gen.done}/${gen.total}`}</span>
              </div>
              <Progress value={genPct} aria-label="Generation progress" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                This runs in the background, so you can close this page. Editing is paused until it finishes.
              </p>
            </>
          ) : (
            <p role="alert" className="flex items-start gap-2 text-sm text-destructive">
              <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {`Generation stopped${gen.done ? ` after ${gen.done} slide${gen.done === 1 ? "" : "s"}` : ""}. ${gen.error ?? ""} You can keep what was written, add files, or start a new brief.`}
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="settings-heading" className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
        <h2 id="settings-heading" className="font-semibold text-card-foreground">Slideshow settings</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="deck-name">Name</Label>
            <Input
              id="deck-name"
              defaultValue={deck.title}
              maxLength={120}
              className="bg-background"
              onBlur={(e) => {
                const title = e.target.value.trim()
                if (title && title !== deck.title) void save({ ...deck, title })
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="deck-interval">Seconds per slide</Label>
            <Input
              id="deck-interval"
              type="number"
              min={2}
              max={600}
              defaultValue={deck.interval}
              className="bg-background"
              onBlur={(e) => {
                const interval = Math.round(Number(e.target.value))
                if (interval >= 2 && interval <= 600 && interval !== deck.interval) void save({ ...deck, interval })
              }}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="deck-transition">Transition</Label>
            <Select
              value={deck.transition}
              onValueChange={(v) => void save({ ...deck, transition: v as Presentation["transition"] })}
            >
              <SelectTrigger id="deck-transition" className="w-full bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fade">Fade</SelectItem>
                <SelectItem value="slide">Slide in</SelectItem>
                <SelectItem value="zoom">Zoom</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="deck-aspect">Screen shape</Label>
            <Select
              value={String(ASPECTS.find((a) => Math.abs(a.value - deck.aspect) < 0.01)?.value ?? deck.aspect)}
              onValueChange={(v) => void save({ ...deck, aspect: Number(v) })}
            >
              <SelectTrigger id="deck-aspect" className="w-full bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ASPECTS.map((a) => (
                  <SelectItem key={a.label} value={String(a.value)}>{a.label}</SelectItem>
                ))}
                {!ASPECTS.some((a) => Math.abs(a.value - deck.aspect) < 0.01) && (
                  <SelectItem value={String(deck.aspect)}>{`From deck (${deck.aspect.toFixed(2)}:1)`}</SelectItem>
                )}
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {"In OpenSim, set the screen prim's media face to match the screen shape (e.g. 1024×576 for 16:9). Add "}
          <code className="font-mono">?slide=3</code>
          {" to start on a slide, "}
          <code className="font-mono">?auto=0</code>
          {" to disable cycling, or "}
          <code className="font-mono">?sound=1</code>
          {" to unmute videos."}
        </p>
      </section>

      <PageWriter
        ensureSlug={async () => deck.slug}
        aspect={deck.aspect}
        pageNumber={deck.slides.length + 1}
        disabled={busy}
        onAdd={(slide) => save({ ...deck, slides: [...deck.slides, slide] })}
      />

      <section aria-labelledby="add-heading" className="flex flex-col gap-3">
        <h2 id="add-heading" className="font-semibold text-foreground">Import slides</h2>
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          className={cn(
            "flex flex-col items-center gap-3 rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors",
            dragging ? "border-accent bg-accent/10" : "border-border bg-card",
          )}
        >
          {generating ? (
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Spinner /> Uploads are paused while AI writes this presentation.
            </p>
          ) : progress ? (
            <div className="flex w-full max-w-md flex-col gap-3" role="status">
              <div className="flex items-center justify-center gap-2 text-sm text-card-foreground">
                <Spinner />
                <span>{progress.label}</span>
                {progress.total > 1 && <span className="font-mono tabular-nums text-muted-foreground">{`${progress.done}/${progress.total}`}</span>}
              </div>
              <Progress value={pct} aria-label="Import progress" />
            </div>
          ) : (
            <>
              <FileUp className="size-8 text-muted-foreground" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-medium text-card-foreground">Drop PowerPoint, image or video files</p>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  Each .pptx is converted slide-by-slide with its pictures and embedded videos. Images and videos become full-screen slides.
                </p>
              </div>
              <Button type="button" onClick={() => inputRef.current?.click()}>Choose files</Button>
            </>
          )}
          <input
            ref={inputRef}
            type="file"
            multiple
            accept={ACCEPT}
            className="sr-only"
            tabIndex={-1}
            aria-label="Upload PowerPoint, image or video files"
            onChange={(e) => void handleFiles(e.target.files)}
          />
        </div>
        {saveError && <p role="alert" className="text-sm text-destructive">{saveError}</p>}
        {warnings.length > 0 && (
          <ul className="flex flex-col gap-1 rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
            {warnings.map((w) => (
              <li key={w} className="flex gap-2">
                <TriangleAlert className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{w}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="slides-heading" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="slides-heading" className="font-semibold text-foreground">Slides</h2>
          <span className="font-mono text-xs text-muted-foreground">{`${deck.slides.length} total`}</span>
        </div>
        {deck.slides.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border px-4 py-8 text-center text-sm text-muted-foreground">
            No slides yet — write a page or import a PowerPoint above to get started.
          </p>
        ) : (
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deck.slides.map((slide, i) => (
              <li key={slide.id} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
                <div className="relative bg-stage">
                  <SlideStage slide={slide} aspect={deck.aspect} mode="thumb" />
                  <span className="absolute left-2 top-2 rounded bg-stage/80 px-1.5 py-0.5 font-mono text-xs tabular-nums text-stage-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-3 p-3">
                  <p className="truncate text-sm font-medium text-card-foreground" title={slide.title}>{slide.title}</p>
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`dur-${slide.id}`} className="shrink-0 text-xs text-muted-foreground">Seconds</Label>
                    <Input
                      id={`dur-${slide.id}`}
                      type="number"
                      min={2}
                      max={600}
                      placeholder={String(deck.interval)}
                      defaultValue={slide.duration ?? ""}
                      className="h-8 w-20 bg-background"
                      onBlur={(e) => {
                        const raw = e.target.value.trim()
                        const duration = raw ? Math.round(Number(raw)) : undefined
                        if (duration !== undefined && (duration < 2 || duration > 600)) return
                        if (duration === slide.duration) return
                        const slides = deck.slides.map((s) => (s.id === slide.id ? { ...s, duration } : s))
                        void save({ ...deck, slides })
                      }}
                    />
                    <div className="ml-auto flex gap-1">
                      <Button type="button" size="icon" variant="ghost" className="size-8" disabled={i === 0} onClick={() => move(i, i - 1)} aria-label={`Move slide ${i + 1} up`}>
                        <ArrowUp aria-hidden="true" />
                      </Button>
                      <Button type="button" size="icon" variant="ghost" className="size-8" disabled={i === deck.slides.length - 1} onClick={() => move(i, i + 1)} aria-label={`Move slide ${i + 1} down`}>
                        <ArrowDown aria-hidden="true" />
                      </Button>
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        className="size-8 text-destructive hover:text-destructive"
                        onClick={() => void save({ ...deck, slides: deck.slides.filter((s) => s.id !== slide.id) })}
                        aria-label={`Delete slide ${i + 1}`}
                      >
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  <SlideAiEditor
                    slug={deck.slug}
                    slide={slide}
                    pageNumber={i + 1}
                    aspect={deck.aspect}
                    disabled={busy}
                    onApply={(edited) => save({ ...deck, slides: deck.slides.map((s) => (s.id === edited.id ? edited : s)) })}
                  />
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      <section className="flex flex-col items-start gap-2 border-t border-border pt-6">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button type="button" variant="outline" className="text-destructive hover:text-destructive">
              <Trash2 aria-hidden="true" /> Delete presentation folder
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>{`Delete "${deck.title}"?`}</AlertDialogTitle>
              <AlertDialogDescription>
                This removes every slide and media file in this folder. In-world screens using this URL will stop working.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={async () => {
                  await fetch(key, { method: "DELETE" })
                  router.push("/simulation/slides")
                }}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </section>
    </div>
  )
}
