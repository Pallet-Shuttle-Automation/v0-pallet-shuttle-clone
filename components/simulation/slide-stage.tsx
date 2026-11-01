"use client"

import type { CSSProperties } from "react"
import type { Paragraph, Slide, SlideElement } from "@/lib/simulation/types"
import { cn } from "@/lib/utils"

type SlideStageProps = {
  slide: Slide
  aspect: number
  mode: "thumb" | "live"
  muted?: boolean
  className?: string
  onVideoEnded?: () => void
  onVideoProgress?: (fraction: number) => void
}

const boxStyle = (el: { x: number; y: number; w: number; h: number; rotation?: number }): CSSProperties => ({
  left: `${el.x}%`,
  top: `${el.y}%`,
  width: `${el.w}%`,
  height: `${el.h}%`,
  transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
})

const ALIGN: Record<Paragraph["align"], CSSProperties["textAlign"]> = {
  left: "left",
  center: "center",
  right: "right",
  justify: "justify",
}

function TextBlock({ el }: { el: Extract<SlideElement, { type: "text" }> }) {
  return (
    <div
      className={cn(
        "absolute flex flex-col overflow-visible",
        el.anchor === "middle" && "justify-center",
        el.anchor === "bottom" && "justify-end",
      )}
      style={{ ...boxStyle(el), backgroundColor: el.fill, padding: "0.6cqw 0.8cqw" }}
    >
      {el.paragraphs.map((p, i) => (
        <p
          key={i}
          className="whitespace-pre-wrap break-words"
          style={{
            textAlign: ALIGN[p.align],
            lineHeight: 1.18,
            paddingLeft: p.bullet ? `${1.6 + (p.level ?? 0) * 2.4}cqw` : p.level ? `${p.level * 2.4}cqw` : undefined,
            textIndent: p.bullet ? "-1.4cqw" : undefined,
            fontSize: `${p.runs[0]?.size ?? 1.5}cqw`,
            marginBottom: "0.35em",
          }}
        >
          {p.bullet && <span aria-hidden="true">{"\u2022\u00A0\u00A0"}</span>}
          {p.runs.map((r, j) => (
            <span
              key={j}
              style={{
                fontSize: `${r.size}cqw`,
                fontWeight: r.bold ? 700 : undefined,
                fontStyle: r.italic ? "italic" : undefined,
                textDecoration: r.underline ? "underline" : undefined,
                color: r.color,
              }}
            >
              {r.text || "\u00A0"}
            </span>
          ))}
        </p>
      ))}
    </div>
  )
}

const formatBytes = (n: number) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`

function FileBlock({ el, mode }: { el: Extract<SlideElement, { type: "file" }>; mode: SlideStageProps["mode"] }) {
  const ext = el.name.includes(".") ? el.name.split(".").pop()!.toUpperCase().slice(0, 4) : "FILE"
  const content = (
    <>
      <span
        aria-hidden="true"
        className="flex shrink-0 items-center justify-center font-bold"
        style={{ height: "100%", aspectRatio: "1", maxHeight: "6cqw", borderRadius: "0.6cqw", backgroundColor: "#F07A2B", color: "#121A28", fontSize: "1.1cqw" }}
      >
        {ext}
      </span>
      <span className="flex min-w-0 flex-col" style={{ gap: "0.2cqw" }}>
        <span className="truncate font-semibold" style={{ fontSize: "1.35cqw", color: "#F3F5F9" }}>{el.name}</span>
        <span style={{ fontSize: "1.05cqw", color: "#A2ACBC" }}>
          {[el.size ? formatBytes(el.size) : null, mode === "live" ? "Open file" : null].filter(Boolean).join(" · ") || ext}
        </span>
      </span>
    </>
  )
  const className = "absolute flex items-center overflow-hidden"
  const style: CSSProperties = { ...boxStyle(el), gap: "1cqw", padding: "0.8cqw", borderRadius: "1cqw", backgroundColor: "#1C2638" }
  if (mode !== "live") return <div className={className} style={style}>{content}</div>
  return (
    <a href={el.src} target="_blank" rel="noreferrer" className={cn(className, "hover:brightness-125")} style={style} aria-label={`Open ${el.name}`}>
      {content}
    </a>
  )
}

function ImageBlock({ el, title }: { el: Extract<SlideElement, { type: "image" }>; title: string }) {
  const fit = el.fit ?? "fill"
  if (el.crop && fit === "fill") {
    const { l, t, r, b } = el.crop
    const w = 100 - l - r || 100
    const h = 100 - t - b || 100
    return (
      <div className="absolute overflow-hidden" style={boxStyle(el)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={el.src}
          alt=""
          draggable={false}
          className="absolute max-w-none"
          style={{
            width: `${(100 / w) * 100}%`,
            height: `${(100 / h) * 100}%`,
            left: `${(-l / w) * 100}%`,
            top: `${(-t / h) * 100}%`,
          }}
        />
      </div>
    )
  }
  return (
    <div className="absolute overflow-hidden" style={boxStyle(el)}>
      {el.backdrop && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={el.src} alt="" aria-hidden="true" draggable={false} className="absolute inset-0 size-full scale-110 object-cover opacity-60 blur-2xl" />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={el.src}
        alt={el.backdrop ? title : ""}
        draggable={false}
        className={cn(
          "relative size-full",
          fit === "contain" && "object-contain",
          fit === "cover" && "object-cover",
          fit === "fill" && "object-fill",
        )}
      />
    </div>
  )
}

function VideoBlock({
  el,
  mode,
  muted,
  onEnded,
  onProgress,
}: {
  el: Extract<SlideElement, { type: "video" }>
  mode: SlideStageProps["mode"]
  muted: boolean
  onEnded?: () => void
  onProgress?: (fraction: number) => void
}) {
  return (
    <div className="absolute overflow-hidden" style={boxStyle(el)}>
      <video
        src={mode === "live" ? el.src : `${el.src}#t=0.5`}
        poster={el.poster}
        className={cn("size-full", el.fit === "cover" ? "object-cover" : el.fit === "fill" ? "object-fill" : "object-contain")}
        muted={muted}
        playsInline
        autoPlay={mode === "live"}
        preload={mode === "live" ? "auto" : "metadata"}
        onEnded={onEnded}
        onTimeUpdate={(e) => {
          const v = e.currentTarget
          if (onProgress && v.duration) onProgress(v.currentTime / v.duration)
        }}
      />
    </div>
  )
}

export function SlideStage({ slide, aspect, mode, muted = true, className, onVideoEnded, onVideoProgress }: SlideStageProps) {
  const firstVideo = slide.elements.findIndex((e) => e.type === "video")
  return (
    <div
      className={cn("relative isolate w-full select-none overflow-hidden font-sans", className)}
      style={{
        aspectRatio: aspect,
        containerType: "inline-size",
        backgroundColor: slide.background?.color ?? "#FFFFFF",
        backgroundImage: slide.background?.image ? `url("${slide.background.image}")` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {slide.elements.map((el, i) => {
        if (el.type === "shape")
          return (
            <div
              key={i}
              aria-hidden="true"
              className="absolute"
              style={{ ...boxStyle(el), backgroundColor: el.fill, borderRadius: el.ellipse ? "50%" : el.rounded ? "1.2cqw" : undefined }}
            />
          )
        if (el.type === "image") return <ImageBlock key={i} el={el} title={slide.title} />
        if (el.type === "file") return <FileBlock key={i} el={el} mode={mode} />
        if (el.type === "video")
          return (
            <VideoBlock
              key={i}
              el={el}
              mode={mode}
              muted={muted}
              onEnded={i === firstVideo ? onVideoEnded : undefined}
              onProgress={i === firstVideo ? onVideoProgress : undefined}
            />
          )
        return <TextBlock key={i} el={el} />
      })}
    </div>
  )
}
