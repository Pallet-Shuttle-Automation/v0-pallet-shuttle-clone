"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import useSWR from "swr"
import { ExternalLink, FolderOpen, Plus, Presentation as PresentationIcon, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { SlideStage } from "./slide-stage"
import { CopyLinkButton } from "./copy-link-button"
import { CustomPageGenerator } from "./custom-page-generator"
import { editorPath, viewerPath, type Presentation, type PresentationSummary } from "@/lib/simulation/types"

const fetcher = async (url: string) => {
  const r = await fetch(url)
  if (!r.ok) throw new Error("Could not load presentations")
  return (await r.json()) as PresentationSummary[]
}

export function usePresentations() {
  return useSWR("/api/simulation/presentations", fetcher, {
    refreshInterval: (data) => (data?.some((p) => p.generating) ? 3000 : 0),
  })
}

const SLIDE_COUNTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const CUSTOM_PAGE = 1

export function GeneratePresentationForm() {
  const router = useRouter()
  const [prompt, setPrompt] = useState("")
  const [slideCount, setSlideCount] = useState(8)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const ready = prompt.trim().length >= 10
  const custom = slideCount === CUSTOM_PAGE

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!ready || custom) return
    setPending(true)
    setError(null)
    const res = await fetch("/api/simulation/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: prompt.trim(), slideCount }),
    })
    if (!res.ok) {
      setError((await res.json().catch(() => null))?.error ?? "Could not start generation")
      setPending(false)
      return
    }
    const created = (await res.json()) as Presentation
    router.push(editorPath(created.slug))
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-lg border border-primary/40 bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-1">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
          <Sparkles className="size-5 text-primary" aria-hidden="true" />
          Create with AI
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {custom
            ? "Build a single custom page. Upload images, PDFs and videos or embed graphics from the web, let AI write the copy, then fine-tune it in the editor."
            : "Describe the presentation. AI writes it slide by slide in the background and saves it as a draft. You can leave this page while it works, then review and publish it."}
        </p>
      </div>
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium text-foreground">Slides</legend>
        <div className="flex flex-wrap gap-1" role="radiogroup" aria-label="Number of slides">
          {SLIDE_COUNTS.map((n) => (
            <Button
              key={n}
              type="button"
              size="sm"
              role="radio"
              aria-checked={slideCount === n}
              variant={slideCount === n ? "default" : "outline"}
              onClick={() => setSlideCount(n)}
              className={n === CUSTOM_PAGE ? "mr-2" : "min-w-9"}
            >
              {n === CUSTOM_PAGE ? "1 · Custom page" : n}
            </Button>
          ))}
        </div>
      </fieldset>
      {custom ? (
        <CustomPageGenerator />
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <Label htmlFor="ai-prompt">Brief</Label>
            <Textarea
              id="ai-prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A pitch for a 3PL in Ohio: how a pallet shuttle system with AGVs doubles storage density, the simulation process we run before install, and next steps."
              maxLength={4000}
              rows={4}
              className="bg-background"
            />
          </div>
          <div className="flex justify-end">
            <Button type="submit" disabled={pending || !ready} className="shrink-0">
              {pending ? <Spinner /> : <Sparkles aria-hidden="true" />}
              {`Generate ${slideCount}-slide presentation`}
            </Button>
          </div>
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        </>
      )}
    </form>
  )
}

function StatusBadge({ p }: { p: PresentationSummary }) {
  if (p.generating) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-xs font-medium text-primary">
        <Spinner className="size-3" /> Writing
      </span>
    )
  }
  return p.published ? (
    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">Published</span>
  ) : (
    <span className="rounded-full border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">Draft</span>
  )
}

export function CreatePresentationForm() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setPending(true)
    setError(null)
    const res = await fetch("/api/simulation/presentations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim() }),
    })
    if (!res.ok) {
      setError((await res.json().catch(() => null))?.error ?? "Could not create presentation")
      setPending(false)
      return
    }
    const created = (await res.json()) as Presentation
    router.push(editorPath(created.slug))
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 sm:p-5">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-card-foreground">New presentation folder</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Name it after the simulation, then drop in PowerPoints, images or videos.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="deck-title">Folder name</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="deck-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Triumph Simulation"
            maxLength={120}
            required
            className="bg-background"
          />
          <Button type="submit" disabled={pending || !title.trim()} className="shrink-0">
            {pending ? <Spinner /> : <Plus aria-hidden="true" />}
            Create folder
          </Button>
        </div>
      </div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </form>
  )
}

export function PresentationGrid({ emptyHint }: { emptyHint?: string }) {
  const { data, error, isLoading } = usePresentations()

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
        <Spinner /> Loading presentations…
      </div>
    )
  }
  if (error) return <p role="alert" className="py-8 text-sm text-destructive">{error.message}</p>
  if (!data?.length) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border px-4 py-10 text-center">
        <FolderOpen className="size-6 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm text-muted-foreground text-pretty">{emptyHint ?? "No presentations yet."}</p>
      </div>
    )
  }

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {data.map((p) => (
        <li key={p.slug} className="flex flex-col overflow-hidden rounded-lg border border-border bg-card">
          <Link href={editorPath(p.slug)} className="block bg-stage" aria-label={`Edit ${p.title}`}>
            {p.firstSlide ? (
              <SlideStage slide={p.firstSlide} aspect={p.aspect} mode="thumb" />
            ) : (
              <div className="flex items-center justify-center text-stage-foreground/60" style={{ aspectRatio: p.aspect }}>
                <PresentationIcon className="size-8" aria-hidden="true" />
              </div>
            )}
          </Link>
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate font-semibold text-card-foreground">{p.title}</h3>
                <StatusBadge p={p} />
              </div>
              <p className="font-mono text-xs text-muted-foreground">
                {`/${p.slug} · ${p.slideCount} slide${p.slideCount === 1 ? "" : "s"}`}
              </p>
            </div>
            <div className="mt-auto flex flex-wrap gap-2">
              <Button asChild size="sm" variant="outline">
                <Link href={editorPath(p.slug)}>Edit</Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <a href={viewerPath(p.slug)} target="_blank" rel="noreferrer">
                  <ExternalLink aria-hidden="true" />
                  View
                </a>
              </Button>
              <CopyLinkButton path={viewerPath(p.slug)} size="sm" />
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
