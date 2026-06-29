"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import { ConversationProvider, useConversation } from "@elevenlabs/react"
import { X, Phone, Send, Loader2 } from "lucide-react"

// ─── Config ─────────────────────────────────────────────────────────────────

const CALL_NUMBER = "+19516292427"
const CALL_DISPLAY = "(951) 629-2427"
const AGENT_AVATAR = "/images/assistant-avatar.png"
const AGENT_NAME = "Lucy"

// Public ElevenLabs agent (text-only mode). Same agent used by the embed widget.
const AGENT_ID = "agent_3001kvkz155zf2y9z3a5kjsz6dms"

// ─── Types ──────────────────────────────────────────────────────────────────

interface Message {
  id: string
  role: "user" | "bot"
  text: string
}

function uid() {
  return Math.random().toString(36).slice(2)
}

// ─── Linkify ──────────────────────────────────────────────────────────────────
// Converts raw URLs / phone numbers in agent text into clickable content.

function renderRichText(text: string) {
  const pattern = /(https?:\/\/[^\s]+|www\.[^\s]+|\b\d{3}[-.]?\d{3}[-.]?\d{4}\b)/g
  const parts = text.split(pattern)

  return parts.map((part, i) => {
    if (!part) return null
    if (/^(https?:\/\/|www\.)/.test(part)) {
      const href = part.startsWith("http") ? part : `https://${part}`
      return (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-2 break-all"
        >
          {part}
        </a>
      )
    }
    if (/^\d{3}[-.]?\d{3}[-.]?\d{4}$/.test(part)) {
      return (
        <a key={i} href={`tel:${part.replace(/[-.]/g, "")}`} className="text-primary underline underline-offset-2">
          {part}
        </a>
      )
    }
    return <span key={i}>{part}</span>
  })
}

// ─── Provider wrapper ─────────────────────────────────────────────────────────
// useConversation must be used within a ConversationProvider.

export function ChatWidget() {
  return (
    <ConversationProvider>
      <ChatWidgetInner />
    </ConversationProvider>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

function ChatWidgetInner() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [isConnecting, setIsConnecting] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  // Messages typed before the session is connected, flushed on connect.
  const pendingRef = useRef<string[]>([])

  const conversation = useConversation({
    textOnly: true,
    onConnect: () => {
      setIsConnecting(false)
      // Flush any messages the user sent while connecting.
      if (pendingRef.current.length) {
        pendingRef.current.forEach((text) => conversation.sendUserMessage(text))
        pendingRef.current = []
      }
    },
    onMessage: (msg: { message?: string; source?: string }) => {
      if (!msg?.message || msg.source === "user") return
      setMessages((prev) => [...prev, { id: uid(), role: "bot", text: msg.message as string }])
    },
    onError: (error: unknown) => {
      setIsConnecting(false)
      console.log("[v0] ElevenLabs conversation error:", error)
    },
  })

  const isConnected = conversation.status === "connected"

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Lazily start the text session the first time the panel is opened.
  const ensureSession = useCallback(() => {
    if (isConnected || isConnecting) return
    setIsConnecting(true)
    try {
      conversation.startSession({ agentId: AGENT_ID })
    } catch (error) {
      setIsConnecting(false)
      console.log("[v0] Failed to start ElevenLabs session:", error)
    }
  }, [conversation, isConnected, isConnecting])

  const handleToggle = () => {
    setIsOpen((open) => {
      const next = !open
      if (next) ensureSession()
      return next
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = inputText.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { id: uid(), role: "user", text: trimmed }])
    setInputText("")
    if (isConnected) {
      conversation.sendUserMessage(trimmed)
    } else {
      // Queue it and make sure a session is starting; it flushes on connect.
      pendingRef.current.push(trimmed)
      ensureSession()
    }
  }

  const canSend = inputText.trim().length > 0

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
      {/* ── Panel ──────────────────────────────────────────────────────── */}
      <div
        className={[
          "w-[360px] max-w-[calc(100vw-3rem)] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden",
          "flex flex-col transition-all duration-300 ease-out origin-bottom-right",
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-2 pointer-events-none",
        ].join(" ")}
        style={{ maxHeight: "520px" }}
        role="dialog"
        aria-label="Pallet Shuttle Assistance"
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="bg-primary px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-primary-foreground/15 flex-shrink-0 ring-2 ring-primary-foreground/20">
              <Image
                src={AGENT_AVATAR || "/placeholder.svg"}
                alt={`${AGENT_NAME}, virtual assistant`}
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-primary-foreground font-semibold text-sm leading-tight">
                {AGENT_NAME} · Pallet Shuttle
              </p>
              <span className="text-primary-foreground/70 text-[11px]">
                {isConnecting ? "Connecting…" : isConnected ? "Online" : "How can we help?"}
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close assistant"
            className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
          {/* Click-to-call CTA */}
          <a
            href={`tel:${CALL_NUMBER}`}
            className="flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 no-underline"
          >
            <span className="flex w-10 h-10 items-center justify-center rounded-full bg-primary-foreground/15 flex-shrink-0">
              <Phone className="w-5 h-5" />
            </span>
            <span className="flex flex-col">
              <span className="text-sm font-semibold leading-tight">Start a call with me</span>
              <span className="text-xs text-primary-foreground/80">{CALL_DISPLAY}</span>
            </span>
          </a>

          {/* Chat messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={["flex", msg.role === "user" ? "justify-end" : "justify-start"].join(" ")}
            >
              <div
                className={[
                  "max-w-[80%] px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm",
                ].join(" ")}
              >
                {renderRichText(msg.text)}
              </div>
            </div>
          ))}

          {messages.length === 0 && (
            <p className="text-xs text-muted-foreground text-center leading-relaxed px-2">
              Tap the button above to call us directly, or type a message below to chat with our assistant.
            </p>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <form
          onSubmit={handleSubmit}
          className="flex-shrink-0 border-t border-border bg-card px-3 py-3 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Type a message…"
            className="flex-1 bg-muted rounded-full px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none border border-transparent focus:border-primary/40 transition-colors"
          />
          <button
            type="submit"
            disabled={!canSend}
            aria-label="Send message"
            className={[
              "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
              canSend
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            ].join(" ")}
          >
            {isConnecting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>

      {/* ── Launcher bubble ────────────────────────────────────────────── */}
      <button
        onClick={handleToggle}
        aria-label={isOpen ? "Close assistant" : "Open assistant"}
        aria-expanded={isOpen}
        className="relative w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center overflow-hidden transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Image
            src={AGENT_AVATAR || "/placeholder.svg"}
            alt={`Chat with ${AGENT_NAME}`}
            fill
            sizes="56px"
            className="object-cover"
          />
        )}
      </button>
    </div>
  )
}
