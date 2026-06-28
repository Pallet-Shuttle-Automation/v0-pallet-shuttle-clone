"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import Link from "next/link"
import {
  Mic,
  MicOff,
  Send,
  X,
  Loader2,
  Volume2,
  VolumeX,
  MessageCircle,
  Bot,
  User,
  Calculator,
  Mail,
} from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

type VoiceStatus = "idle" | "listening" | "thinking" | "speaking"

interface Message {
  id: string
  role: "user" | "bot"
  text: string
  timestamp: Date
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function uid() {
  return Math.random().toString(36).slice(2)
}

function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2">
      {/* Bot avatar */}
      <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
        <Bot className="w-3.5 h-3.5 text-primary-foreground" />
      </div>
      <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
      </div>
    </div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function VoiceWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [voiceStatus, setVoiceStatus] = useState<VoiceStatus>("idle")
  const [messages, setMessages] = useState<Message[]>([])
  const [inputText, setInputText] = useState("")
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [isMuted, setIsMuted] = useState(false)
  const [isThinking, setIsThinking] = useState(false)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const watermarkRef = useRef<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  // ── Auto-scroll to latest message ─────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isThinking])

  // ── Init Direct Line conversation on mount ────────────────────────────────
  useEffect(() => {
    const init = async () => {
      try {
        const res = await fetch("/api/directline", { method: "POST" })
        if (!res.ok) throw new Error("Failed to start conversation")
        const data = await res.json()
        setConversationId(data.conversationId)
        setIsReady(true)
      } catch {
        setErrorMsg("Could not connect. Reload to retry.")
      }
    }
    init()
  }, [])

  // ── Focus input when panel opens ──────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // ── TTS ───────────────────────────────────────────────────────────────────
  const speak = useCallback(
    async (text: string) => {
      if (isMuted) return
      setVoiceStatus("speaking")
      try {
        const res = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        })
        if (!res.ok) throw new Error("TTS failed")

        const blob = await res.blob()
        const url = URL.createObjectURL(blob)

        if (audioRef.current) {
          audioRef.current.pause()
          URL.revokeObjectURL(audioRef.current.src)
        }

        const audio = new Audio(url)
        audioRef.current = audio

        audio.onended = () => {
          setVoiceStatus("idle")
          URL.revokeObjectURL(url)
          audioRef.current = null
        }
        audio.onerror = () => {
          setVoiceStatus("idle")
          audioRef.current = null
        }
        await audio.play()
      } catch {
        setVoiceStatus("idle")
      }
    },
    [isMuted]
  )

  // ── Poll Direct Line for bot reply ────────────────────────────────────────
  const pollForReply = useCallback(
    async (convId: string, preSendWatermark: string | null) => {
      setIsThinking(true)
      const MAX_ATTEMPTS = 12
      const INTERVAL_MS = 1500

      for (let i = 0; i < MAX_ATTEMPTS; i++) {
        await new Promise((r) => setTimeout(r, INTERVAL_MS))
        try {
          const url =
            `/api/poll?conversationId=${encodeURIComponent(convId)}` +
            (preSendWatermark ? `&watermark=${encodeURIComponent(preSendWatermark)}` : "")

          const res = await fetch(url)
          if (!res.ok) continue

          const data = await res.json()

          // Bot configuration error — show a clean message, never speak raw error text
          if (data.error === "bot_config_error") {
            if (data.watermark != null) watermarkRef.current = data.watermark
            setIsThinking(false)
            setVoiceStatus("idle")
            showError(data.message ?? "The assistant is not available right now. Please try again.")
            return
          }

          if (data.text) {
            if (data.watermark != null) watermarkRef.current = data.watermark

            setMessages((prev) => [
              ...prev,
              { id: uid(), role: "bot", text: data.text, timestamp: new Date() },
            ])
            setIsThinking(false)
            await speak(data.text)
            return
          }
        } catch {
          // swallow, retry
        }
      }

      setIsThinking(false)
      setVoiceStatus("idle")
      showError("No response received. Please try again.")
    },
    [speak]
  )

  // ── Send message (text or transcription) ─────────────────────────────────
  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim()
      if (!conversationId || !trimmed) return

      setErrorMsg(null)

      // Add user bubble immediately
      setMessages((prev) => [
        ...prev,
        { id: uid(), role: "user", text: trimmed, timestamp: new Date() },
      ])

      // Snapshot watermark before sending to prevent duplicate bot replies
      const preSendWatermark = watermarkRef.current

      try {
        const res = await fetch("/api/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, message: trimmed }),
        })
        if (!res.ok) throw new Error("Send failed")
        await pollForReply(conversationId, preSendWatermark)
      } catch {
        setIsThinking(false)
        setVoiceStatus("idle")
        showError("Send failed. Please try again.")
      }
    },
    [conversationId, pollForReply]
  )

  // ── Error helper ──────────────────────────────────────────────────────────
  const showError = (msg: string) => {
    setErrorMsg(msg)
    setTimeout(() => setErrorMsg(null), 4000)
  }

  // ── Web Speech API ────────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR =
      (window as typeof window & { SpeechRecognition?: typeof SpeechRecognition }).SpeechRecognition ||
      (window as typeof window & { webkitSpeechRecognition?: typeof SpeechRecognition })
        .webkitSpeechRecognition

    if (!SR) {
      showError("Speech recognition is not supported in this browser.")
      return
    }

    if (recognitionRef.current) recognitionRef.current.stop()

    const recognition = new SR()
    recognitionRef.current = recognition
    recognition.lang = "en-US"
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => setVoiceStatus("listening")

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript
      recognition.stop()
      setVoiceStatus("idle")
      setInputText(transcript)
      sendMessage(transcript)
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error !== "aborted") {
        setVoiceStatus("idle")
        showError(`Mic error: ${event.error}`)
      }
    }

    recognition.onend = () => {
      setVoiceStatus((prev) => (prev === "listening" ? "idle" : prev))
    }

    recognition.start()
  }, [sendMessage])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setVoiceStatus("idle")
  }, [])

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setVoiceStatus("idle")
  }, [])

  // ── Submit text from input ────────────────────────────────────────────────
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim() || isThinking || voiceStatus === "listening") return
    const text = inputText
    setInputText("")
    sendMessage(text)
  }

  // ── Mic button click ──────────────────────────────────────────────────────
  const handleMicClick = useCallback(() => {
    if (!isReady) return
    if (voiceStatus === "listening") return stopListening()
    if (voiceStatus === "speaking") return stopSpeaking()
    if (voiceStatus === "idle") return startListening()
  }, [voiceStatus, isReady, startListening, stopListening, stopSpeaking])

  // ── Mute toggle ───────────────────────────────────────────────────────────
  const toggleMute = useCallback(() => {
    if (!isMuted && audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
      setVoiceStatus("idle")
    }
    setIsMuted((m) => !m)
  }, [isMuted])

  // ── Derived state ─────────────────────────────────────────────────────────
  const isBusy = isThinking || voiceStatus === "listening" || voiceStatus === "speaking"
  const unreadCount = 0 // could extend with unread tracking

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">

      {/* ── Chat Panel ─────────────────────────────────────────────────── */}
      <div
        className={[
          "w-[360px] bg-card rounded-2xl shadow-2xl border border-border overflow-hidden",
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
            <div className="w-8 h-8 rounded-full bg-primary-foreground/15 flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <p className="text-primary-foreground font-semibold text-sm leading-tight">
                Pallet Shuttle Assistance
              </p>
              <div className="flex items-center gap-1.5">
                <span
                  className={[
                    "w-1.5 h-1.5 rounded-full",
                    isReady ? "bg-accent" : "bg-primary-foreground/40",
                  ].join(" ")}
                />
                <span className="text-primary-foreground/70 text-[11px]">
                  {!isReady
                    ? "Connecting…"
                    : voiceStatus === "listening"
                    ? "Listening…"
                    : isThinking
                    ? "Thinking…"
                    : voiceStatus === "speaking"
                    ? "Speaking…"
                    : "Online"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Mute toggle */}
            <button
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute voice" : "Mute voice"}
              className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            {/* Close */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
              className="w-8 h-8 rounded-full flex items-center justify-center text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0"
          aria-live="polite"
          aria-relevant="additions"
        >
          {messages.length === 0 && !isThinking && (
            <div className="h-full flex flex-col items-center justify-center text-center px-6 py-8 gap-3">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                <Bot className="w-7 h-7 text-primary" />
              </div>
              <p className="text-sm font-semibold text-foreground">
                How can I help you today?
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Ask me about our Pallet Shuttle systems, AGVs, picking solutions, or anything about warehouse automation.
              </p>
              {/* Suggestion chips */}
              <div className="flex flex-wrap justify-center gap-2 mt-1">
                {[
                  "What is a Pallet Shuttle?",
                  "Tell me about FORK-iT",
                  "How does TRAK-iT work?",
                ].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setInputText(s)
                      sendMessage(s)
                    }}
                    disabled={!isReady}
                    className="text-[11px] px-3 py-1.5 rounded-full border border-primary/30 text-primary bg-primary/5 hover:bg-primary/10 transition-colors disabled:opacity-50"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Quick action buttons */}
              <div className="flex flex-col gap-2 w-full mt-3">
                <Link
                  href="/warehouse-storage-calculator"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
                >
                  <Calculator className="w-4 h-4" />
                  Space Calculator
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-primary/30 bg-primary/5 text-primary text-xs font-semibold hover:bg-primary/10 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Contact Us
                </Link>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={[
                "flex items-end gap-2",
                msg.role === "user" ? "flex-row-reverse" : "",
              ].join(" ")}
            >
              {/* Avatar */}
              <div
                className={[
                  "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                  msg.role === "user"
                    ? "bg-accent"
                    : "bg-primary",
                ].join(" ")}
              >
                {msg.role === "user" ? (
                  <User className="w-3.5 h-3.5 text-accent-foreground" />
                ) : (
                  <Bot className="w-3.5 h-3.5 text-primary-foreground" />
                )}
              </div>

              {/* Bubble */}
              <div
                className={[
                  "max-w-[72%] px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground rounded-2xl rounded-br-sm"
                    : "bg-muted text-foreground rounded-2xl rounded-bl-sm",
                ].join(" ")}
              >
                <p>{msg.text}</p>
                <p
                  className={[
                    "text-[10px] mt-1",
                    msg.role === "user"
                      ? "text-primary-foreground/60 text-right"
                      : "text-muted-foreground",
                  ].join(" ")}
                >
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))}

          {isThinking && <TypingIndicator />}

          {/* Error toast inside chat */}
          {errorMsg && (
            <div className="flex justify-center">
              <span className="text-xs px-3 py-1.5 rounded-full bg-destructive/10 text-destructive border border-destructive/20">
                {errorMsg}
              </span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div className="flex-shrink-0 border-t border-border bg-card px-3 py-3">
          {/* Listening / speaking banner */}
          {(voiceStatus === "listening" || voiceStatus === "speaking") && (
            <div
              className={[
                "mb-2 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2",
                voiceStatus === "listening"
                  ? "bg-destructive/10 text-destructive"
                  : "bg-primary/10 text-primary",
              ].join(" ")}
            >
              <span
                className={[
                  "w-1.5 h-1.5 rounded-full animate-pulse",
                  voiceStatus === "listening" ? "bg-destructive" : "bg-primary",
                ].join(" ")}
              />
              {voiceStatus === "listening" ? "Listening — speak now…" : "Speaking response…"}
            </div>
          )}

          <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
            {/* Text input */}
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                !isReady
                  ? "Connecting…"
                  : voiceStatus === "listening"
                  ? "Listening…"
                  : "Type a message…"
              }
              disabled={!isReady || voiceStatus === "listening"}
              className={[
                "flex-1 bg-muted rounded-full px-4 py-2 text-sm text-foreground",
                "placeholder:text-muted-foreground outline-none border border-transparent",
                "focus:border-primary/40 transition-colors",
                "disabled:opacity-50 disabled:cursor-not-allowed",
              ].join(" ")}
            />

            {/* Send button */}
            <button
              type="submit"
              disabled={!inputText.trim() || isBusy || !isReady}
              aria-label="Send message"
              className={[
                "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
                inputText.trim() && !isBusy && isReady
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                  : "bg-muted text-muted-foreground cursor-not-allowed",
              ].join(" ")}
            >
              <Send className="w-4 h-4" />
            </button>

            {/* Mic button */}
            <button
              type="button"
              onClick={handleMicClick}
              disabled={!isReady || isThinking}
              aria-label={
                voiceStatus === "listening"
                  ? "Stop listening"
                  : voiceStatus === "speaking"
                  ? "Stop speaking"
                  : "Start voice input"
              }
              aria-pressed={voiceStatus === "listening"}
              className={[
                "w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 transition-all",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                voiceStatus === "listening"
                  ? "bg-destructive text-white shadow-md animate-pulse"
                  : voiceStatus === "speaking"
                  ? "bg-accent text-accent-foreground shadow-md animate-pulse"
                  : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary",
              ].join(" ")}
            >
              {voiceStatus === "listening" ? (
                <MicOff className="w-4 h-4" />
              ) : voiceStatus === "speaking" ? (
                <Volume2 className="w-4 h-4" />
              ) : isThinking ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
          </form>
        </div>
      </div>

      {/* ── Floating Trigger Button ────────────────────────────────────── */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close Pallet Shuttle Assistance" : "Open Pallet Shuttle Assistance"}
        aria-expanded={isOpen}
        className={[
          "w-14 h-14 rounded-full flex items-center justify-center",
          "bg-primary text-primary-foreground shadow-xl",
          "hover:bg-primary/90 hover:scale-105 active:scale-95",
          "transition-all duration-200 focus:outline-none",
          "focus-visible:ring-4 focus-visible:ring-primary/40 focus-visible:ring-offset-2",
          "relative",
        ].join(" ")}
      >
        {/* Unread dot — when closed and messages exist from bot */}
        {!isOpen && messages.some((m) => m.role === "bot") && (
          <span
            className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-accent border-2 border-card"
            aria-hidden="true"
          />
        )}

        {/* Connecting spinner */}
        {!isReady && !errorMsg && (
          <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
        )}

        {isReady && (
          <div
            className="transition-all duration-200"
            style={{
              transform: isOpen ? "rotate(90deg) scale(0.85)" : "rotate(0deg) scale(1)",
              opacity: 1,
            }}
          >
            {isOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <MessageCircle className="w-5 h-5" />
            )}
          </div>
        )}
      </button>
    </div>
  )
}
