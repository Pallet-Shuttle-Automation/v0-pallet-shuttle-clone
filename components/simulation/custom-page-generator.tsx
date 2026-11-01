"use client"

import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { PageWriter } from "./page-writer"
import { editorPath, type Presentation, type Slide } from "@/lib/simulation/types"

const DEFAULT_ASPECT = 16 / 9
const api = (slug: string) => `/api/simulation/presentations/${slug}`

export function CustomPageGenerator() {
  const router = useRouter()
  const slugRef = useRef<Promise<string> | null>(null)
  const [aspect, setAspect] = useState(DEFAULT_ASPECT)

  function ensureSlug() {
    slugRef.current ??= (async () => {
      const res = await fetch("/api/simulation/presentations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Custom page" }),
      })
      if (!res.ok) throw new Error("Could not create page")
      const created = (await res.json()) as Presentation
      setAspect(created.aspect || DEFAULT_ASPECT)
      return created.slug
    })().catch((e) => {
      slugRef.current = null
      throw e
    })
    return slugRef.current
  }

  async function onAdd(slide: Slide) {
    try {
      const slug = await ensureSlug()
      const current = await fetch(api(slug), { cache: "no-store" })
      if (!current.ok) return false
      const deck = (await current.json()) as Presentation
      const res = await fetch(api(slug), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...deck, title: slide.title || deck.title, slides: [slide] }),
      })
      if (!res.ok) return false
      router.push(editorPath(slug))
      return true
    } catch {
      return false
    }
  }

  return (
    <PageWriter
      ensureSlug={ensureSlug}
      aspect={aspect}
      disabled={false}
      onAdd={onAdd}
      heading="Custom page generator"
      addLabel="Create page"
    />
  )
}
