"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Mic, MicOff, Loader2, Volume2 } from "lucide-react"

// ─── Types ────────────────────────────────────────────────────────────────────

type Status = "idle" | "listening" | "thinking" | "speaking"

interface StatusConfig {
  label: string
  ariaLabel: string
  /** Tailwind ring / background colour classes applied to the button */
  buttonStyle: string
  /** Show animated pulse rings */
  pulse: boolean
}

const STATUS_CONFIG: Record<Status, StatusConfig> = {
  idle: {
    label: "",
    ariaLabel: "Start voice assistant",
    buttonStyle: "bg-[#0078D4] hover:bg-[#006BBE] active:bg-[#005EA6] shadow-[0_4px_24px_rgba(0,120,212,0.45)]",
    pulse: false,
  },
  listening: {
    label: "Listening…",
    ariaLabel: "Stop listening",
    buttonStyle: "bg-[#D93025] hover:bg-[#C5281E] shadow-[0_4px_24px_rgba(217,48,37,0.5)]",
    pulse: true,
  },
  thinking: {
    label: "Thinking…",
    ariaLabel: "Waiting for response",
    buttonStyle: "bg-[#0078D4] shadow-[0_4px_24px_rgba(0,120,212,0.35)] cursor-default",
    pulse: false,
  },
  speaking: {
    label: "Speaking…",
    ariaLabel: "Stop audio",
    buttonStyle: "bg-[#107C10] hover:bg-[#0E6F0E] shadow-[0_4px_24px_rgba(16,124,16,0.5)]",
    pulse: true,
  },
}

// ─── Component ────────────────────────────────────────────────────────────────

export function VoiceWidget() {
  const [status, setStatus] = useState<Status>("idle")
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  // Single source of truth for watermark — never drives a re-render so a ref is sufficient
  const watermarkRef = useRef<string | null>(null)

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

  // ── TTS: call /api/tts and play the returned audio ────────────────────────
  const speak = useCallback(async (text: string) => {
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

      // Clean up previous audio
      if (audioRef.current) {
        audioRef.current.pause()
        URL.revokeObjectURL(audioRef.current.src)
      }

      const audio = new Audio(url)
      audioRef.current = audio

      audio.onended = () => {
        setStatus("idle")
        URL.revokeObjectURL(url)
        audioRef.current = null
      }
      audio.onerror = () => {
        setStatus("idle")
        audioRef.current = null
      }

      await audio.play()
    } catch {
      setStatus("idle")
    }
  }, [])

  // ── Poll /api/poll until the bot replies ──────────────────────────────────
  // `preSendWatermark` is the watermark snapshotted *before* the user message
  // was sent — this guarantees we only see activities newer than that point,
  // preventing any previously-seen bot reply from being replayed.
  const pollForReply = useCallback(
    async (convId: string, preSendWatermark: string | null) => {
      setStatus("thinking")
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

          if (data.text) {
            // Advance the stored watermark so the NEXT poll starts after this reply
            if (data.watermark != null) {
              watermarkRef.current = data.watermark
            }
            await speak(data.text)
            return
          }
        } catch {
          // swallow and retry
        }
      }

      // Timed out without a reply
      setStatus("idle")
      setErrorMsg("No response. Please try again.")
      setTimeout(() => setErrorMsg(null), 3000)
    },
    [speak]
  )

  // ── Send the transcribed text to /api/send ────────────────────────────────
  const sendMessage = useCallback(
    async (text: string) => {
      if (!conversationId || !text.trim()) return
      setErrorMsg(null)

      // Snapshot watermark BEFORE sending so pollForReply only sees replies
      // that arrive after this exact message — prevents duplicate responses.
      const preSendWatermark = watermarkRef.current

      try {
        const res = await fetch("/api/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ conversationId, message: text.trim() }),
        })
        if (!res.ok) throw new Error("Send failed")
        await pollForReply(conversationId, preSendWatermark)
      } catch {
        setStatus("idle")
        setErrorMsg("Send failed. Please try again.")
        setTimeout(() => setErrorMsg(null), 3000)
      }
    },
    [conversationId, pollForReply]
  )

  // ── Web Speech API ─────────────────────────────────────────────────────────
  const startListening = useCallback(() => {
    const SR =
      (window as typeof window & { SpeechRecognition?: typeof SpeechRecognition }).SpeechRecognition ||
      (window as typeof window & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition

    if (!SR) {
      setErrorMsg("Speech recognition is not supported in this browser.")
      setTimeout(() => setErrorMsg(null), 4000)
      return
    }

    if (recognitionRef.current) recognitionRef.current.stop()

    const recognition = new SR()
    recognitionRef.current = recognition
    recognition.lang = "en-US"
    recognition.interimResults = false
    recognition.maxAlternatives = 1

    recognition.onstart = () => setStatus("listening")

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript
      recognition.stop()
      sendMessage(transcript)
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      if (event.error !== "aborted") {
        setStatus("idle")
        setErrorMsg(`Mic error: ${event.error}`)
        setTimeout(() => setErrorMsg(null), 3000)
      }
    }

    recognition.onend = () => {
      // Guard: only reset if still in listening (not yet moved to thinking)
      setStatus((prev) => (prev === "listening" ? "idle" : prev))
    }

    recognition.start()
  }, [sendMessage])

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
    setStatus("idle")
  }, [])

  const stopSpeaking = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    setStatus("idle")
  }, [])

  // ── Main click handler ─────────────────────────────────────────────────────
  const handleClick = useCallback(() => {
    if (!isReady) return
    if (status === "idle") return startListening()
    if (status === "listening") return stopListening()
    if (status === "speaking") return stopSpeaking()
    // "thinking" — do nothing, let it resolve
  }, [status, isReady, startListening, stopListening, stopSpeaking])

  // ── Derived UI values ──────────────────────────────────────────────────────
  const cfg = STATUS_CONFIG[status]
  const showLabel = status !== "idle" || !!errorMsg
  const labelText = errorMsg ?? cfg.label
  const isThinking = status === "thinking"
  const isDisabled = isThinking || !isReady

  return (
    <div
      className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2"
      aria-live="polite"
    >
      {/* Status pill — floats above the button */}
      <div
        aria-live="polite"
        className={[
          "px-3 py-1.5 rounded-full text-xs font-medium tracking-wide",
          "bg-white/95 text-gray-800 shadow-md border border-gray-100",
          "backdrop-blur-sm transition-all duration-300",
          showLabel ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1 pointer-events-none",
          errorMsg ? "text-red-600 border-red-200" : "",
        ].join(" ")}
      >
        {labelText}
      </div>

      {/* Main floating button */}
      <div className="relative flex items-center justify-center">

        {/* Pulse rings — listening & speaking states */}
        {cfg.pulse && (
          <>
            <span
              className="absolute inset-0 rounded-full opacity-40 animate-ping"
              style={{ backgroundColor: status === "listening" ? "#D93025" : "#107C10" }}
              aria-hidden="true"
            />
            <span
              className="absolute -inset-2.5 rounded-full opacity-20 animate-ping [animation-delay:200ms]"
              style={{ backgroundColor: status === "listening" ? "#D93025" : "#107C10" }}
              aria-hidden="true"
            />
            <span
              className="absolute -inset-5 rounded-full opacity-10 animate-ping [animation-delay:400ms]"
              style={{ backgroundColor: status === "listening" ? "#D93025" : "#107C10" }}
              aria-hidden="true"
            />
          </>
        )}

        <button
          onClick={handleClick}
          disabled={isDisabled}
          aria-label={cfg.ariaLabel}
          aria-pressed={status === "listening"}
          className={[
            "relative z-10 flex items-center justify-center",
            "w-16 h-16 rounded-full text-white",
            "transition-all duration-200 ease-out",
            "focus:outline-none focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-70",
            "select-none",
            cfg.buttonStyle,
            !isDisabled ? "hover:scale-105 active:scale-95" : "",
          ].join(" ")}
        >
          {/* Icon */}
          {isThinking ? (
            <Loader2 className="w-7 h-7 animate-spin" aria-hidden="true" />
          ) : status === "listening" ? (
            <MicOff className="w-7 h-7" aria-hidden="true" />
          ) : status === "speaking" ? (
            <Volume2 className="w-7 h-7" aria-hidden="true" />
          ) : (
            <Mic className="w-7 h-7" aria-hidden="true" />
          )}

          {/* Connecting spinner overlay */}
          {!isReady && !errorMsg && (
            <span
              className="absolute inset-0 rounded-full bg-black/20 flex items-center justify-center"
              aria-hidden="true"
            >
              <Loader2 className="w-5 h-5 animate-spin text-white" />
            </span>
          )}
        </button>
      </div>
    </div>
  )
}
