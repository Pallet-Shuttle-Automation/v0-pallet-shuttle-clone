"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Mic, MicOff, X, Volume2, VolumeX, Loader2, MessageSquare } from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

interface Message {
  id: string
  role: "user" | "bot"
  text: string
  timestamp: Date
}

type WidgetStatus = "idle" | "listening" | "thinking" | "speaking"

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Poll Direct Line for bot replies after we send a message. */
async function pollForBotReply(
  conversationId: string,
  afterWatermark: string | null
): Promise<{ text: string; watermark: string } | null> {
  const secret = null // polling is done client-side against the server route
  // We proxy through our own server to keep the secret safe
  const url = `/api/poll?conversationId=${encodeURIComponent(conversationId)}${afterWatermark ? `&watermark=${encodeURIComponent(afterWatermark)}` : ""}`

  const res = await fetch(url)
  if (!res.ok) return null

  const data = await res.json()
  return data
}

// ─── Component ────────────────────────────────────────────────────────────────

export function VoiceWidget() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<WidgetStatus>("idle")
  const [messages, setMessages] = useState<Message[]>([])
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [watermark, setWatermark] = useState<string | null>(null)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [transcript, setTranscript] = useState("")
  const [error, setError] = useState<string | null>(null)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // ── Scroll to bottom on new message ────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // ── Start a Direct Line conversation on first open ─────────────────────────
  useEffect(() => {
    if (!open || conversationId) return

    const start = async () => {
      try {
        const res = await fetch("/api/directline", { method: "POST" })
        if (!res.ok) throw new Error("Failed to start conversation")
        const data = await res.json()
        setConversationId(data.conversationId)

        // Welcome message
        setMessages([
          {
            id: "welcome",
            role: "bot",
            text: "Hi! I'm your Pallet Shuttle AI assistant. Tap the mic and ask me anything about our automated storage solutions.",
            timestamp: new Date(),
          },
        ])
      } catch {
        setError("Could not connect to assistant. Please try again.")
      }
    }

    start()
  }, [open, conversationId])

  // ── Poll for bot reply ──────────────────────────────────────────────────────
  const waitForBotReply = useCallback(
    async (convId: string, currentWatermark: string | null) => {
      setStatus("thinking")

      // Poll up to 10 times with 1.5 s intervals
      for (let i = 0; i < 10; i++) {
        await new Promise((r) => setTimeout(r, 1500))

        try {
          const res = await fetch(
            `/api/poll?conversationId=${encodeURIComponent(convId)}${currentWatermark ? `&watermark=${encodeURIComponent(currentWatermark)}` : ""}`
          )
          if (!res.ok) continue

          const data = await res.json()

          if (data.text) {
            const botMessage: Message = {
              id: `bot-${Date.now()}`,
              role: "bot",
              text: data.text,
              timestamp: new Date(),
            }
            setMessages((prev) => [...prev, botMessage])
            setWatermark(data.watermark ?? null)

            if (voiceEnabled) {
              await speakText(data.text)
            } else {
              setStatus("idle")
            }
            return
          }
        } catch {
          // keep polling
        }
      }

      setStatus("idle")
      setError("No response received. Please try again.")
    },
    [voiceEnabled]
  )

  // ── ElevenLabs TTS ──────────────────────────────────────────────────────────
  const speakText = async (text: string) => {
    setStatus("speaking")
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
        setStatus("idle")
        URL.revokeObjectURL(url)
      }
      audio.onerror = () => setStatus("idle")
      await audio.play()
    } catch {
      setStatus("idle")
    }
  }

  // ── Send a text message to Copilot ──────────────────────────────────────────
  const sendMessage = useCallback(
    async (text: string) => {
      if (!conversationId || !text.trim()) return

      const userMessage: Message = {
        id: `user-${Date.now()}`,
        role: "user",
        text: text.trim(),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, userMessage])
      setTranscript("")
      setError(null)

      try {
        const res = await fetch("/api/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, message: text.trim() }),
        })
        if (!res.ok) throw new Error("Send failed")
        await waitForBotReply(conversationId, watermark)
      } catch {
        setStatus("idle")
        setError("Failed to send message. Please try again.")
      }
    },
    [conversationId, watermark, waitForBotReply]
  )

  // ── Web Speech API microphone ───────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR =
      (window as typeof window & { SpeechRecognition?: typeof SpeechRecognition; webkitSpeechRecognition?: typeof SpeechRecognition }).SpeechRecognition ||
      (window as typeof window & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition

    if (!SR) {
      setError("Speech recognition is not supported in this browser.")
      return
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }

    const recognition = new SR()
    recognitionRef.current = recognition
    recognition.lang = "en-US"
    recognition.interimResults = true
    recognition.maxAlternatives = 1

    recognition.onstart = () => setStatus("listening")

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = event.results[event.results.length - 1]
      const text = result[0].transcript
      setTranscript(text)

      if (result.isFinal) {
        recognition.stop()
        sendMessage(text)
      }
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error !== "aborted") {
        setStatus("idle")
        setError("Microphone error: " + event.error)
      }
    }

    recognition.onend = () => {
      if (status === "listening") setStatus("idle")
    }

    recognition.start()
  }, [sendMessage, status])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setStatus("idle")
    setTranscript("")
  }, [])

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setStatus("idle")
  }, [])

  const handleMicClick = useCallback(() => {
    if (!conversationId) return
    if (status === "listening") {
      stopListening()
    } else if (status === "speaking") {
      stopSpeaking()
    } else if (status === "idle") {
      startListening()
    }
  }, [status, conversationId, startListening, stopListening, stopSpeaking])

  const handleClose = () => {
    stopListening()
    stopSpeaking()
    setOpen(false)
  }

  // ── Mic button appearance ────────────────────────────────────────────────────
  const micBtnClass = (() => {
    const base =
      "relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    if (status === "listening")
      return `${base} bg-destructive text-destructive-foreground shadow-lg scale-110`
    if (status === "speaking")
      return `${base} bg-accent text-accent-foreground shadow-lg`
    if (status === "thinking")
      return `${base} bg-muted text-muted-foreground`
    return `${base} bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg hover:scale-105`
  })()

  return (
    <>
      {/* Floating trigger button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open AI voice assistant"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <MessageSquare className="w-6 h-6" aria-hidden="true" />
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full bg-primary/30 animate-ping"
            aria-hidden="true"
          />
        </button>
      )}

      {/* Widget panel */}
      {open && (
        <div
          role="dialog"
          aria-label="AI voice assistant"
          aria-modal="true"
          className="fixed bottom-6 right-6 z-50 flex flex-col w-80 sm:w-96 rounded-2xl bg-card text-card-foreground shadow-2xl border border-border overflow-hidden"
          style={{ maxHeight: "min(560px, calc(100dvh - 3rem))" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-none">Pallet Shuttle AI</p>
                <p className="text-xs text-primary-foreground/70 mt-0.5">
                  {status === "idle" && "Ready"}
                  {status === "listening" && "Listening..."}
                  {status === "thinking" && "Thinking..."}
                  {status === "speaking" && "Speaking..."}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setVoiceEnabled((v) => !v)}
                aria-label={voiceEnabled ? "Mute voice" : "Enable voice"}
                className="p-1.5 rounded-full hover:bg-primary-foreground/10 transition-colors"
              >
                {voiceEnabled ? (
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                onClick={handleClose}
                aria-label="Close assistant"
                className="p-1.5 rounded-full hover:bg-primary-foreground/10 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            aria-label="Conversation"
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Interim transcript */}
            {transcript && (
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-br-sm px-3 py-2 text-sm bg-primary/40 text-primary-foreground italic">
                  {transcript}
                </div>
              </div>
            )}

            {/* Thinking indicator */}
            {status === "thinking" && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:0ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:150ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <p className="text-xs text-destructive text-center px-2">{error}</p>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 px-4 py-4 border-t border-border shrink-0 bg-card">
            {/* Initializing state */}
            {!conversationId && !error && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                Connecting...
              </div>
            )}

            {/* Mic button */}
            {(conversationId || error) && (
              <>
                <button
                  onClick={handleMicClick}
                  disabled={status === "thinking" || !conversationId}
                  aria-label={
                    status === "listening"
                      ? "Stop listening"
                      : status === "speaking"
                      ? "Stop speaking"
                      : "Start voice input"
                  }
                  className={micBtnClass}
                >
                  {status === "thinking" ? (
                    <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                  ) : status === "listening" ? (
                    <MicOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Mic className="w-5 h-5" aria-hidden="true" />
                  )}

                  {/* Listening pulse rings */}
                  {status === "listening" && (
                    <>
                      <span className="absolute inset-0 rounded-full bg-destructive/30 animate-ping" aria-hidden="true" />
                      <span className="absolute -inset-2 rounded-full border-2 border-destructive/20 animate-ping [animation-delay:150ms]" aria-hidden="true" />
                    </>
                  )}
                </button>

                <p className="text-xs text-muted-foreground text-center w-28">
                  {status === "idle" && "Tap mic to speak"}
                  {status === "listening" && "Tap to stop"}
                  {status === "thinking" && "Getting response..."}
                  {status === "speaking" && "Tap to stop audio"}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
