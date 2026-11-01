"use client"

import { useRef, useState, type FormEvent } from "react"
import { ExternalLink, FileUp, RotateCcw, Wand2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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

export function PptxQuickConvert() {
  const { mutate } = usePresentations()
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [dragging, setDragging] = useState(false)
  const [naming, setNaming] = useState(false)
  const [name, setName] = useState("")
  const [progress, setProgress] = useState<ImportProgress | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ slug: string; title: string; slides: number } | null>(null)
  const busy = progress !== null

  function pick(files: FileList | null) {
    const f = files?.[0]
    if (!f) return
    if (!isPptx(f)) {
      setError("Please choose a .pptx PowerPoint file.")
      return
    }
    setError(null)
    setResult(null)
    setFile(f)
  }

  function openNaming() {
    if (!file) return
    setName(file.name.replace(/\.pptx$/i, "").replace(/[-_]+/g, " ").trim())
    setNaming(true)
  }

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!file || !name.trim()) return
    setNaming(false)
    setError(null)
    setProgress({ label: "Creating folder", done: 0, total: 1 })
    try {
      const created = await request<Presentation>(
        "/api/simulation/presentations",
        { method: "POST", body: JSON.stringify({ title: name.trim() }) },
        "Could not create the folder",
      )
      const { slides, aspect } = await importFiles(created.slug, [file], setProgress)
      if (!slides.length) throw new Error("No slides were found in that PowerPoint.")
      setProgress({ label: "Saving slides", done: 0, total: 1 })
      const key = `/api/simulation/presentations/${created.slug}`
      await request(
        key,
        {
          method: "PUT",
          body: JSON.stringify({
            title: created.title,
            aspect: aspect ?? created.aspect,
            interval: created.interval,
            transition: created.transition,
            slides,
          }),
        },
        "Could not save the slides",
      )
      setProgress({ label: "Publishing", done: 0, total: 1 })
      await request(`${key}/publish`, { method: "POST", body: JSON.stringify({ published: true }) }, "Could not publish")
      setResult({ slug: created.slug, title: created.title, slides: slides.length })
      setFile(null)
      mutate()
    } catch (err) {
      setError(err instanceof Error ? err.message : "Conversion failed")
    } finally {
      setProgress(null)
    }
  }

  function reset() {
    setResult(null)
    setFile(null)
    setError(null)
    if (inputRef.current) inputRef.current.value = ""
  }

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
          Upload a .pptx, click Create, name it and save. You get a published slider page with a link you can copy.
        </p>
      </div>

      {result ? (
        <div className="flex flex-col gap-3 rounded-md border border-primary/40 bg-background p-4" role="status">
          <div className="flex flex-col gap-0.5">
            <p className="font-semibold text-foreground">{`"${result.title}" is live`}</p>
            <p className="font-mono text-xs text-muted-foreground break-all">
              {`${typeof window === "undefined" ? "" : window.location.origin}${viewerPath(result.slug)} · ${result.slides} slide${result.slides === 1 ? "" : "s"}`}
            </p>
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
              Convert another
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
          <label
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              if (!busy) pick(e.dataTransfer.files)
            }}
            className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-md border border-dashed px-4 py-6 text-center transition-colors ${
              dragging ? "border-primary bg-primary/10" : "border-border bg-background hover:border-primary/60"
            } ${busy ? "pointer-events-none opacity-60" : ""}`}
          >
            <input
              ref={inputRef}
              type="file"
              accept={ACCEPT}
              className="sr-only"
              disabled={busy}
              onChange={(e) => pick(e.target.files)}
            />
            <span className="text-sm font-medium text-foreground">
              {file ? file.name : "Drop a PowerPoint here or click to browse"}
            </span>
            <span className="text-xs text-muted-foreground">
              {file ? `${(file.size / 1024 / 1024).toFixed(1)} MB · ready to convert` : ".pptx files only"}
            </span>
          </label>
          <Button type="button" onClick={openNaming} disabled={!file || busy} className="sm:h-auto sm:min-w-32">
            {busy ? <Spinner /> : <Wand2 aria-hidden="true" />}
            Create
          </Button>
        </div>
      )}

      {progress && (
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {progress.total > 1 ? `${progress.label} (${progress.done}/${progress.total})` : `${progress.label}…`}
        </p>
      )}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

      <Dialog open={naming} onOpenChange={setNaming}>
        <DialogContent>
          <form onSubmit={save} className="flex flex-col gap-4">
            <DialogHeader>
              <DialogTitle>Name your slider</DialogTitle>
              <DialogDescription>This name is used for the folder and the page link.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <Label htmlFor="pptx-name">File name</Label>
              <Input
                id="pptx-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={120}
                required
                autoFocus
              />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setNaming(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={!name.trim()}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
