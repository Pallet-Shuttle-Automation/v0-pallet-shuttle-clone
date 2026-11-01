"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { ConversationProvider, useConversation } from "@elevenlabs/react"
import { X, Phone, Send, Loader2, MessageSquare, Mic, MicOff, CalendarCheck, ArrowLeft } from "lucide-react"

// ─── Config ─────────────────────────────────────────────────────────────────

const AGENT_AVATAR = "/images/assistant-avatar.png"
const AGENT_NAME = "Lucy"

// Public ElevenLabs agent. Same agent used by the embed widget.
const AGENT_ID = "agent_3001kvkz155zf2y9z3a5kjsz6dms"

// Discovery-call scheduler shown when the user books a call.
const DISCOVERY_CALL_URL = "https://calendly.com/steve-palletshuttle/30min"

// Per-browser-session keys. ElevenLabs fires its "first message" greeting on
// every new session/connection, which otherwise repeats on each refresh or
// reconnect. We track that Lucy has already greeted (and keep the transcript)
// so the conversation feels continuous instead of re-announcing itself.
const GREETED_KEY = "lucy_greeted"
const TRANSCRIPT_KEY = "lucy_transcript"

type Mode = "text" | "voice"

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
  const pathname = usePathname()
  // The simulation area will get its own assistant.
  if (pathname?.startsWith("/simulation")) return null

  return (
    <ConversationProvider>
      <ChatWidgetInner />
    </ConversationProvider>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

function ChatWidgetInner() {
  const [isOpen, setIsOpen] = useState(false)
  // Voice-first: the panel opens in voice mode by default.
  const [mode, setMode] = useState<Mode>("voice")
  // When true, the panel drops the chat UI and shows only the Calendly
  // discovery-call scheduler.
  const [showDiscovery, setShowDiscovery] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [isConnecting, setIsConnecting] = useState(false)
  // User-facing error (e.g. mic permission denied / no mic device found).
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  // Messages typed before the session is connected, flushed on connect.
  const pendingRef = useRef<string[]>([])
  // Texts the user typed (in either mode) that were added to the transcript
  // optimistically. The agent echoes these back over the live transcript, so
  // we track them here to drop the duplicate echo when it arrives.
  const typedTextsRef = useRef<string[]>([])
  // Keep the current mode readable inside callbacks without stale closures.
  const modeRef = useRef<Mode>("voice")
  // True right after a session starts — the next bot message is the agent's
  // opening greeting, which we suppress if Lucy has already greeted.
  const awaitingGreetingRef = useRef(false)
  // Whether Lucy has greeted in this browser session (persisted).
  const greetedRef = useRef(false)
  // Guards persistence until after we've restored from sessionStorage.
  const hydratedRef = useRef(false)

  const conversation = useConversation({
    onConnect: () => {
      setIsConnecting(false)
      // Flush any text messages queued while connecting (text mode only).
      if (pendingRef.current.length) {
        pendingRef.current.forEach((text) => conversation.sendUserMessage(text))
        pendingRef.current = []
      }
    },
    onMessage: (msg: { message?: string; source?: string }) => {
      if (!msg?.message) return
      const isUser = msg.source === "user"
      // Typed messages (in either mode) are added optimistically on submit and
      // then echoed back over the transcript — drop that duplicate echo.
      if (isUser) {
        const idx = typedTextsRef.current.indexOf(msg.message)
        if (idx !== -1) {
          typedTextsRef.current.splice(idx, 1)
          return
        }
        // In text mode there is no spoken input, so any remaining user echo is
        // just a repeat we don't need. In voice mode we render spoken turns.
        if (modeRef.current === "text") return
      }
      // The first bot message after a session starts is the agent's greeting.
      if (!isUser && awaitingGreetingRef.current) {
        awaitingGreetingRef.current = false
        if (greetedRef.current) {
          // Already greeted in this browser session — drop the repeat.
          return
        }
        greetedRef.current = true
        try {
          sessionStorage.setItem(GREETED_KEY, "1")
        } catch {
          // sessionStorage unavailable — greeting will simply show again.
        }
      }
      setMessages((prev) => [...prev, { id: uid(), role: isUser ? "user" : "bot", text: msg.message as string }])
    },
    onError: (error: unknown) => {
      setIsConnecting(false)
      const raw = typeof error === "string" ? error : (error as { message?: string })?.message || String(error)
      const isMicIssue = /permission|denied|device|not found|notallowed|notfound/i.test(raw)
      setErrorMsg(
        isMicIssue
          ? "I couldn't access your microphone. Please allow mic access in your browser (or check that a mic is connected), then try again — or switch to Chat and type instead."
          : "Something went wrong starting the call. Please try again, or switch to Chat to type your message.",
      )
      console.log("[v0] ElevenLabs conversation error:", error)
    },
  })

  const isConnected = conversation.status === "connected"

  // Restore greeting flag + transcript from this browser session on mount.
  useEffect(() => {
    try {
      greetedRef.current = sessionStorage.getItem(GREETED_KEY) === "1"
      const saved = sessionStorage.getItem(TRANSCRIPT_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as Message[]
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed)
      }
    } catch {
      // Ignore unavailable/corrupt storage.
    }
    hydratedRef.current = true
  }, [])

  // Persist the transcript so a refresh keeps the conversation visible.
  useEffect(() => {
    if (!hydratedRef.current) return
    try {
      sessionStorage.setItem(TRANSCRIPT_KEY, JSON.stringify(messages))
    } catch {
      // Ignore storage write failures.
    }
  }, [messages])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // Start (or restart) a session in the requested mode.
  const connect = useCallback(
    (targetMode: Mode) => {
      modeRef.current = targetMode
      // The next bot message from this fresh session is its opening greeting.
      awaitingGreetingRef.current = true
      setErrorMsg(null)
      setIsConnecting(true)
      try {
        if (conversation.status === "connected" || conversation.status === "connecting") {
          conversation.endSession()
        }
        conversation.startSession({
          agentId: AGENT_ID,
          connectionType: targetMode === "voice" ? "webrtc" : "websocket",
          textOnly: targetMode === "text",
        } as Parameters<typeof conversation.startSession>[0])
      } catch (error) {
        setIsConnecting(false)
        console.log("[v0] Failed to start ElevenLabs session:", error)
      }
    },
    [conversation],
  )

  // Tear down any live voice/chat session. This ENDS the ElevenLabs
  // conversation server-side — the SDK cannot resume a closed conversation, so
  // the next startSession() begins a brand-new conversation with no memory.
  // For that reason we only call this for voice (to stop per-minute billing)
  // and on full page unload; text sessions are kept alive across
  // minimize/close/tab-switch so reopening continues the same thread.
  const disconnect = useCallback(() => {
    if (conversation.status === "connected" || conversation.status === "connecting") {
      conversation.endSession()
    }
    setIsConnecting(false)
  }, [conversation])

  // Book a discovery call: tear down any live chat/voice session and swap the
  // panel over to the Calendly scheduler only.
  const openDiscovery = useCallback(() => {
    disconnect()
    setShowDiscovery(true)
  }, [disconnect])

  const handleToggle = () => {
    setIsOpen((open) => {
      const next = !open
      if (next) {
        if (conversation.status !== "connected" && conversation.status !== "connecting") {
          connect(modeRef.current)
        }
      } else if (modeRef.current === "voice") {
        // Closing/minimizing the panel — drop the voice call to stop
        // per-minute billing. Text sessions stay connected so reopening
        // continues the same conversation.
        disconnect()
      }
      return next
    })
  }

  // End the VOICE call when the panel is closed by any path (e.g. header X
  // button). Text sessions stay connected so reopening keeps the same thread.
  useEffect(() => {
    if (!isOpen) {
      if (modeRef.current === "voice") disconnect()
      // Reset back to the chat view for the next time the panel opens.
      setShowDiscovery(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  // Drop the VOICE call if the user backgrounds the tab (stops per-minute
  // billing) — but keep text sessions alive so switching tabs mid-chat doesn't
  // reset the conversation. Always end on full page unload since the SDK can't
  // resume a conversation across a reload anyway.
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === "hidden" && modeRef.current === "voice") disconnect()
    }
    document.addEventListener("visibilitychange", handleVisibility)
    window.addEventListener("pagehide", disconnect)
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility)
      window.removeEventListener("pagehide", disconnect)
    }
  }, [disconnect])

  // Keep-alive: while a TEXT session is connected, periodically signal user
  // activity so the WebSocket doesn't idle out between messages (which would
  // otherwise force a brand-new conversation on the next message). Voice uses
  // an always-on audio stream and doesn't need this.
  useEffect(() => {
    if (mode !== "text" || !isConnected) return
    const id = window.setInterval(() => {
      try {
        conversation.sendUserActivity()
      } catch {
        // No-op if the session dropped between ticks.
      }
    }, 25000)
    return () => window.clearInterval(id)
  }, [mode, isConnected, conversation])

  const switchMode = async (targetMode: Mode) => {
    if (targetMode === mode) return
    setMode(targetMode)
    setErrorMsg(null)
    if (targetMode === "voice") {
      const ok = await ensureMicrophone()
      if (!ok) return
    }
    connect(targetMode)
  }

  // Ask the browser for mic access up front so the permission prompt appears
  // immediately and we can give clear feedback if it's blocked. Returns true
  // when the mic is available. Voice needs this before starting a session.
  const ensureMicrophone = useCallback(async (): Promise<boolean> => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setErrorMsg(
        "Voice isn't supported in this browser. Please switch to Chat and type your message instead.",
      )
      return false
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      // Release the temporary stream — the SDK opens its own once connected.
      stream.getTracks().forEach((t) => t.stop())
      return true
    } catch (err) {
      const inIframe = typeof window !== "undefined" && window.self !== window.top
      setErrorMsg(
        inIframe
          ? "Microphone access is blocked inside this embedded preview. Open the site in its own browser tab and allow mic access to start a call — or switch to Chat and type instead."
          : "I couldn't access your microphone. Please allow mic access in your browser (or check that a mic is connected), then try again — or switch to Chat and type instead.",
      )
      console.log("[v0] Microphone permission error:", err)
      return false
    }
  }, [])

  // Pinned CTA: begin (or ensure) the in-app voice conversation.
  const startVoiceCall = async () => {
    if (mode === "voice" && (isConnecting || isConnected)) return
    setMode("voice")
    setErrorMsg(null)
    const ok = await ensureMicrophone()
    if (!ok) return
    connect("voice")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = inputText.trim()
    if (!trimmed) return
    setMessages((prev) => [...prev, { id: uid(), role: "user", text: trimmed }])
    setInputText("")
    // Remember it so the transcript echo of this typed message is deduped.
    typedTextsRef.current.push(trimmed)
    if (isConnected) {
      conversation.sendUserMessage(trimmed)
    } else {
      pendingRef.current.push(trimmed)
      // Connect in the current mode so typing in voice mode keeps the call.
      connect(mode)
    }
  }

  const toggleMute = () => {
    // Guard: setMuted throws if there is no active session yet.
    if (conversation.status !== "connected") return
    conversation.setMuted(!conversation.isMuted)
  }

  const canSend = inputText.trim().length > 0

  const statusLabel = isConnecting
    ? "Connecting…"
    : isConnected
      ? mode === "voice"
        ? conversation.isSpeaking
          ? "Speaking…"
          : "Listening…"
        : "Online"
      : "How can we help?"

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans pointer-events-none">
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
          {showDiscovery ? (
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setShowDiscovery(false)}
                aria-label="Back to assistant"
                className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <p className="text-primary-foreground font-semibold text-sm leading-tight">Book a Discovery Call</p>
                <span className="text-primary-foreground/70 text-[11px]">Pick a time that works for you</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 flex-shrink-0">
                {/* Live pulse rings — animate while connected / speaking */}
                {(isConnected || isConnecting) && (
                  <span
                    className={[
                      "absolute -inset-1 rounded-full bg-primary-foreground/30",
                      conversation.isSpeaking ? "animate-ping" : "animate-pulse",
                    ].join(" ")}
                  />
                )}
                <div className="relative w-9 h-9 rounded-full overflow-hidden bg-primary-foreground/15 ring-2 ring-primary-foreground/40">
                  <Image
                    src={AGENT_AVATAR || "/placeholder.svg"}
                    alt={`${AGENT_NAME}, virtual assistant`}
                    fill
                    sizes="36px"
                    className="object-cover"
                  />
                </div>
                {/* Online status dot */}
                <span
                  className={[
                    "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-primary",
                    isConnected ? "bg-green-400" : "bg-primary-foreground/40",
                  ].join(" ")}
                />
              </div>
              <div>
                <p className="text-primary-foreground font-semibold text-sm leading-tight">{AGENT_NAME} · Pallet Shuttle</p>
                <span className="text-primary-foreground/70 text-[11px]">{statusLabel}</span>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close assistant"
            className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Book a discovery call — pinned to the top of the chat window */}
        {!showDiscovery && (
          <div className="flex-shrink-0 border-b border-border bg-accent/10 px-3 py-2.5">
            <button
              onClick={openDiscovery}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
            >
              <CalendarCheck className="w-4 h-4" />
              Book a Discovery Call
            </button>
          </div>
        )}

        {/* Discovery-call scheduler — replaces the chat UI once booked */}
        {showDiscovery ? (
          <div className="flex-1 min-h-0 bg-card">
            <iframe
              src={`${DISCOVERY_CALL_URL}?hide_gdpr_banner=1&embed_type=Inline`}
              title="Book a Discovery Call"
              className="w-full h-full border-0"
              style={{ minHeight: "440px" }}
            />
          </div>
        ) : (
          <>
        {/* Mode toggle */}
        <div className="flex-shrink-0 border-b border-border bg-muted/40 p-1.5 flex gap-1">
          <button
            onClick={() => switchMode("voice")}
            aria-pressed={mode === "voice"}
            className={[
              "flex-1 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors",
              mode === "voice"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            <Mic className="w-3.5 h-3.5" />
            Voice
          </button>
          <button
            onClick={() => switchMode("text")}
            aria-pressed={mode === "text"}
            className={[
              "flex-1 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors",
              mode === "text"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            ].join(" ")}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            Chat
          </button>
        </div>

        {/* Pinned click-to-call CTA — starts the in-app voice session */}
        <div className="flex-shrink-0 border-b border-border bg-card px-4 py-3">
          <button
            onClick={startVoiceCall}
            disabled={mode === "voice" && (isConnecting || isConnected)}
            className="w-full flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:cursor-default disabled:hover:scale-100"
          >
            <span className="relative flex w-10 h-10 items-center justify-center rounded-full bg-primary-foreground/15 flex-shrink-0">
              {!(mode === "voice" && isConnected) && (
                <span className="absolute inset-0 rounded-full bg-primary-foreground/20 animate-ping" />
              )}
              {mode === "voice" && isConnecting ? (
                <Loader2 className="relative w-5 h-5 animate-spin" />
              ) : (
                <Phone className="relative w-5 h-5" />
              )}
            </span>
            <span className="text-sm font-semibold leading-tight">
              {mode === "voice" && isConnecting
                ? "Connecting…"
                : mode === "voice" && isConnected
                  ? "Call in progress — talk to me"
                  : "Start a call with me"}
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
          {/* Error banner — mic permission / device problems, etc. */}
          {errorMsg && (
            <div
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs leading-relaxed text-destructive"
            >
              {errorMsg}
            </div>
          )}

          {/* Chat / transcript messages */}
          {messages.map((msg) => (
            <div key={msg.id} className={["flex", msg.role === "user" ? "justify-end" : "justify-start"].join(" ")}>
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
              {mode === "voice"
                ? "Switch on your mic and start talking to Lucy — or type a message below. The live transcript appears here."
                : "Tap the button above to call us directly, or type a message below to chat with our assistant."}
            </p>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Footer — text input is available in BOTH modes; voice mode also
            shows the mic controls above the input so the user can talk or type. */}
        <div className="flex-shrink-0 border-t border-border bg-card px-3 py-3 flex flex-col gap-2.5">
          {mode === "voice" && (
            <div className="flex items-center justify-center">
              {isConnecting ? (
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Connecting…
                </span>
              ) : (
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={conversation.isMuted ? "Unmute microphone" : "Mute microphone"}
                  className={[
                    "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                    conversation.isMuted
                      ? "bg-muted text-muted-foreground hover:text-foreground"
                      : "bg-primary text-primary-foreground hover:bg-primary/90",
                  ].join(" ")}
                >
                  {conversation.isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  {conversation.isMuted ? "Mic muted" : "Mic on"}
                </button>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={mode === "voice" ? "Or type a message…" : "Type a message…"}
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
              {isConnecting && mode === "text" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </form>
        </div>
          </>
        )}
      </div>

      {/* ── Launcher ───────────────────────────────────────────────────── */}
      <div className={["flex items-center gap-2.5 pointer-events-auto", !isOpen ? "chat-launcher-float" : ""].join(" ")}>
        {/* "Click to talk to me" pill — only in the small/collapsed version */}
        {!isOpen && (
          <button
            onClick={handleToggle}
            aria-label="Open assistant"
            className="rounded-full bg-card text-foreground shadow-lg border border-border px-4 py-2.5 text-sm font-semibold transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 animate-in fade-in slide-in-from-right-2"
          >
            Click to talk to me
          </button>
        )}

        {/* Avatar bubble */}
        <button
          onClick={handleToggle}
          aria-label={isOpen ? "Close assistant" : "Open assistant"}
          aria-expanded={isOpen}
          className="relative w-14 h-14 flex-shrink-0 rounded-full transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          {/* Live pulse rings to make the avatar feel alive */}
          {!isOpen && (
            <>
              <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
              <span className="absolute -inset-1 rounded-full bg-primary/15 animate-pulse" />
            </>
          )}
          <span
            className={[
              "relative flex w-14 h-14 items-center justify-center overflow-hidden rounded-full bg-primary text-primary-foreground shadow-2xl ring-2 ring-primary-foreground/30",
              !isOpen ? "chat-launcher-glow" : "",
            ].join(" ")}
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
          </span>
          {/* Online status dot */}
          {!isOpen && (
            <span className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full bg-green-400 ring-2 ring-card" />
          )}
        </button>
      </div>
    </div>
  )
}
