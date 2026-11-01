"use client"

import { useState, type FormEvent, type KeyboardEvent } from "react"
import { Sparkles, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { SlideStage } from "./slide-stage"
import type { Slide } from "@/lib/simulation/types"

const SUGGESTIONS = [
  "Make the headline shorter and punchier",
  "Rewrite the text for a warehouse operations manager",
  "Use a dark navy background with white text",
  "Turn the body into 3 concise bullet points",
]

type Props = {
  slug: string
  slide: Slide
  pageNumber: number
  aspect: number
  disabled?: boolean
  onApply: (slide: Slide) => Promise<boolean>
}

export function SlideAiEditor({ slug, slide, pageNumber, aspect, disabled, onApply }: Props) {
  const [open, setOpen] = useState(false)
  const [instruction, setInstruction] = useState("")
  const [draft, setDraft] = useState<Slide | null>(null)
  const [working, setWorking] = useState(false)
  const [applying, setApplying] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function reset() {
    setInstruction("")
    setDraft(null)
    setError(null)
  }

  async function generate(e?: FormEvent) {
    e?.preventDefault()
    if (instruction.trim().length < 3 || working) return
    setWorking(true)
    setError(null)
    try {
      const res = await fetch(`/api/simulation/presentations/${slug}/edit-slide`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slideId: slide.id, instruction }),
      })
      const data = await res.json().catch(() => null)
      if (!res.ok || !data?.slide) throw new Error(data?.error ?? "AI edit failed")
      setDraft(data.slide as Slide)
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI edit failed")
    } finally {
      setWorking(false)
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter" || e.shiftKey) return
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    void generate()
  }

  async function apply() {
    if (!draft) return
    setApplying(true)
    const ok = await onApply(draft)
    setApplying(false)
    if (ok) {
      setOpen(false)
      reset()
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (working || applying) return
        setOpen(next)
        if (!next) reset()
      }}
    >
      <DialogTrigger asChild>
        <Button type="button" size="sm" variant="secondary" className="w-full" disabled={disabled}>
          <Sparkles aria-hidden="true" /> Edit with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>{`Edit page ${pageNumber} with AI`}</DialogTitle>
          <DialogDescription>
            Describe the change. You&apos;ll see a preview before anything is saved.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <figcaption className="text-xs font-medium text-muted-foreground">Current</figcaption>
            <div className="overflow-hidden rounded-md border border-border bg-stage">
              <SlideStage slide={slide} aspect={aspect} mode="thumb" />
            </div>
          </figure>
          <figure className="flex flex-col gap-2">
            <figcaption className="text-xs font-medium text-muted-foreground">AI version</figcaption>
            <div className="relative overflow-hidden rounded-md border border-border bg-stage">
              {draft ? (
                <SlideStage slide={draft} aspect={aspect} mode="thumb" />
              ) : (
                <div style={{ aspectRatio: aspect }} className="flex items-center justify-center p-4 text-center text-sm text-stage-foreground/70">
                  {working ? (
                    <span className="flex items-center gap-2"><Spinner /> Rewriting this page…</span>
                  ) : (
                    "Your edited page will appear here"
                  )}
                </div>
              )}
              {draft && working && (
                <div className="absolute inset-0 flex items-center justify-center bg-stage/70 text-sm text-stage-foreground">
                  <span className="flex items-center gap-2"><Spinner /> Rewriting this page…</span>
                </div>
              )}
            </div>
          </figure>
        </div>

        <form onSubmit={generate} className="flex flex-col gap-3">
          <Label htmlFor={`ai-edit-${slide.id}`}>{draft ? "Refine further" : "What should change?"}</Label>
          <Textarea
            id={`ai-edit-${slide.id}`}
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            onKeyDown={onKeyDown}
            maxLength={2000}
            rows={3}
            placeholder="e.g. Rewrite the title to focus on throughput and make the text larger"
            className="bg-background"
            disabled={working}
          />
          {!draft && (
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setInstruction(s)}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <DialogFooter className="gap-2 sm:justify-between">
            <Button type="submit" variant={draft ? "outline" : "default"} disabled={working || applying || instruction.trim().length < 3}>
              {working ? <Spinner /> : <Sparkles aria-hidden="true" />} {draft ? "Regenerate" : "Generate"}
            </Button>
            {draft && (
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="ghost" onClick={() => setDraft(null)} disabled={working || applying}>
                  <Undo2 aria-hidden="true" /> Discard
                </Button>
                <Button type="button" onClick={apply} disabled={working || applying}>
                  {applying && <Spinner />} Apply to page
                </Button>
              </div>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
