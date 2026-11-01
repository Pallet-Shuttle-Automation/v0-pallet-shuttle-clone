"use client"

import { useRef, useState } from "react"
import { ExternalLink, FileUp, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { CopyLinkButton } from "./copy-link-button"
import { usePresentations } from "./presentation-library"
import { importFiles, isPptx, type ImportProgress } from "@/lib/simulation/import"
import { viewerPath, type Presentation } from "@/lib/simulation/types"

const ACCEPT = ".pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation"

async function request<T>(url: string, init: RequestInit, fallback: string): Promise<T> {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json" } })
  if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? fallback)
  return (await res.json()) as T
}

function titleFromFile(file: File) {
  return file.name.replace(/\.pptx$/i, "").replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim() || "Untitled slider"
}

export function PptxQuickConvert() {
  const { mutate } = usePresentations()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [progress, setProgress] = useState<ImportProgress | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ slug: string; title: string; slides: number } | null>(null)
  const busy = progress !== null

  async function convert(file: File) {
    setError(null)
    setResult(null)
    setFileName(file.name)
    setProgress({ label: "Creating slider", done: 0, total: 1 })
    try {
      const created = await request<Presentation>(
        "/api/simulation/presentations",
        { method: "POST", body: JSON.stringify({ title: titleFromFile(file) }) },
        "Could not create the slider",
      )
      const { slides, aspect } = await importFiles(created.slug, [file], setProgress)
      if (!slides.length) throw new Error("No slides were found in that PowerPoint.")
      setProgress({ label: "Saving pages", done: 0, total: 1 })
      const key = `/api/simulation/presentations/${created.slug}`
      await request(
        key,
        {
          method: "PUT",
          body: JSON.stringify({
            title: created.title,
            aspect: aspect ?? created.aspect,
            interval: 3,
            transition: created.transition,
            slides,
          }),
        },
        "Could not save the pages",
      )
      setProgress({ label: "Publishing", done: 0, total: 1 })
      await request(`${key}/publish`, { method: "POST", body: JSON.stringify({ published: true }) }, "Could not publish")
      setResult({ slug: created.slug, title: created.title, slides: slides.length })
      mutate()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed")
    } finally {
      setProgress(null)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  function pick(files: FileList | null) {
    const f = files?.[0]
    if (!f || busy) return
    if (!isPptx(f)) {
      setError("Please choose a .pptx PowerPoint file.")
      return
    }
    void convert(f)
  }

  function reset() {
    setResult(null)
    setFileName(null)
    setError(null)
  }

  const url = result ? `${typeof window === "undefined" ? "" : window.location.origin}${viewerPath(result.slug)}` : ""

  return (
    <section
      aria-labelledby="pptx-convert-heading"
      className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5"
    >
      <div className="flex flex-col gap-1">
        <h2 id="pptx-convert-heading" className="flex items-center gap-2 text-lg font-semibold text-card-foreground">
          <FileUp className="size-5 text-primary" aria-hidden="true" />
          PowerPoint to web slider
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Drop in a .pptx and the pages are built and published for you. Copy the main slide URL when it&apos;s done.
        </p>
      </div>

      {result ? (
        <div className="flex flex-col gap-3 rounded-md border border-primary/40 bg-background p-4" role="status">
          <div className="flex flex-col gap-0.5">
            <p className="font-semibold text-foreground">{`"${result.title}" is live · ${result.slides} page${result.slides === 1 ? "" : "s"}`}</p>
            <p className="font-mono text-xs text-muted-foreground break-all">{url}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <CopyLinkButton path={viewerPath(result.slug)} label="Copy URL" />
            <Button asChild variant="outline">
              <a href={viewerPath(result.slug)} target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden="true" />
                Open
              </a>
            </Button>
            <Button type="button" variant="ghost" onClick={reset}>
              <RotateCcw aria-hidden="true" />
              Upload another
            </Button>
          </div>
        </div>
      ) : (
        <label
          onDragOver={(e) => {
            e.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragging(false)
            pick(e.dataTransfer.files)
          }}
          aria-busy={busy}
          className={`flex cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed px-4 py-8 text-center transition-colors ${
            dragging ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/60"
          } ${busy ? "pointer-events-none" : ""}`}
        >
          <input
            ref={inputRef}
            type="file"
            accept={ACCEPT}
            className="sr-only"
            disabled={busy}
            onChange={(e) => pick(e.target.files)}
          />
          {busy ? (
            <>
              <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Spinner />
                {fileName}
              </span>
              <span className="text-xs text-muted-foreground" aria-live="polite">
                {progress.total > 1 ? `${progress.label} (${progress.done}/${progress.total})` : `${progress.label}…`}
              </span>
            </>
          ) : (
            <>
              <span className="text-sm font-medium text-foreground">Drop a PowerPoint here or click to browse</span>
              <span className="text-xs text-muted-foreground">.pptx files only · pages auto-advance every 3 seconds</span>
            </>
          )}
        </label>
      )}

      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </section>
  )
}
