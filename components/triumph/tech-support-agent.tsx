"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ConversationProvider, useConversation } from "@elevenlabs/react"
import Image from "next/image"
import { Loader2, MessageSquare, Mic, MicOff, Phone, PhoneOff, Send, X } from "lucide-react"
import { cn } from "@/lib/utils"

const AGENT_NAME = "Tech Support Agent"
const AGENT_ID = process.env.NEXT_PUBLIC_TECH_SUPPORT_AGENT_ID || "agent_7501m7td2aagfesawsyfzkn65sqv"
const IS_LINKED = AGENT_ID.length > 0

const TRANSCRIPT_KEY = "triumph_tech_support_transcript"

const QUICK_PROMPTS = [
  "Look up a shuttle fault code",
  "Shuttle won't charge",
  "Lift not responding",
  "Safe maintenance access steps",
]

type Mode = "voice" | "text"

interface Message {
  id: string
  role: "user" | "agent"
  text: string
}

function uid() {
  return Math.random().toString(36).slice(2)
}

export function TechSupportAgent({ userName }: { userName: string }) {
  return (
    <ConversationProvider>
      <TechSupportAgentInner userName={userName} />
    </ConversationProvider>
  )
}

function TechSupportAgentInner({ userName }: { userName: string }) {
  const transcriptKey = `${TRANSCRIPT_KEY}_${userName.toLowerCase()}`
  const firstName = userName.trim().split(/\s+/)[0] || userName
  const [isOpen, setIsOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [mode, setMode] = useState<Mode>("text")
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isConnecting, setIsConnecting] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const modeRef = useRef<Mode>("text")
  const pendingRef = useRef<string[]>([])
  const typedRef = useRef<string[]>([])
  const endRef = useRef<HTMLDivElement | null>(null)
  const hydratedRef = useRef(false)

  const conversation = useConversation({
    onConnect: () => {
      setIsConnecting(false)
      pendingRef.current.forEach((text) => conversation.sendUserMessage(text))
      pendingRef.current = []
    },
    onMessage: (msg: { message?: string; source?: string }) => {
      if (!msg?.message) return
      const isUser = msg.source === "user"
      if (isUser) {
        const idx = typedRef.current.indexOf(msg.message)
        if (idx !== -1) {
          typedRef.current.splice(idx, 1)
          return
        }
        if (modeRef.current === "text") return
      }
      setMessages((prev) => [...prev, { id: uid(), role: isUser ? "user" : "agent", text: msg.message as string }])
    },
    onError: (error: unknown) => {
      setIsConnecting(false)
      setErrorMsg("Could not reach the Tech Support Agent. Try again, or switch modes.")
      console.log("[v0] Tech support agent error:", error)
    },
  })

  const isConnected = conversation.status === "connected"

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(transcriptKey)
      if (saved) setMessages(JSON.parse(saved) as Message[])
    } catch {
      // Storage unavailable or corrupt; start with an empty transcript.
    }
    hydratedRef.current = true
  }, [])

  useEffect(() => {
    if (!hydratedRef.current) return
    try {
      sessionStorage.setItem(transcriptKey, JSON.stringify(messages))
    } catch {
      // Ignore storage write failures.
    }
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const connect = useCallback(
    (target: Mode) => {
      if (!IS_LINKED) return
      modeRef.current = target
      setErrorMsg(null)
      setIsConnecting(true)
      try {
        if (conversation.status === "connected" || conversation.status === "connecting") conversation.endSession()
        conversation.startSession({
          agentId: AGENT_ID,
          connectionType: target === "voice" ? "webrtc" : "websocket",
          textOnly: target === "text",
          // In ElevenLabs, set the agent's first message to "Hi {{user_name}}, how can I help today?"
          dynamicVariables: { user_name: userName },
        } as Parameters<typeof conversation.startSession>[0])
      } catch (error) {
        setIsConnecting(false)
        console.log("[v0] Failed to start tech support session:", error)
      }
    },
    [conversation],
  )

  const disconnect = useCallback(() => {
    if (conversation.status === "connected" || conversation.status === "connecting") conversation.endSession()
    setIsConnecting(false)
  }, [conversation])

  // Voice is billed per minute, so drop it whenever the panel closes or the tab hides.
  useEffect(() => {
    if (!isOpen && modeRef.current === "voice") disconnect()
  }, [isOpen, disconnect])

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden" && modeRef.current === "voice") disconnect()
    }
    document.addEventListener("visibilitychange", onHide)
    window.addEventListener("pagehide", disconnect)
    return () => {
      document.removeEventListener("visibilitychange", onHide)
      window.removeEventListener("pagehide", disconnect)
    }
  }, [disconnect])

  const ensureMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach((t) => t.stop())
      return true
    } catch {
      const inIframe = window.self !== window.top
      setErrorMsg(
        inIframe
          ? "Microphone is blocked in this embedded preview. Open the page in its own tab, or use Chat."
          : "Microphone access was denied. Allow mic access in your browser, or use Chat.",
      )
      return false
    }
  }

  const switchMode = (target: Mode) => {
    if (target === mode) return
    if (modeRef.current === "voice") disconnect()
    setMode(target)
    modeRef.current = target
    setErrorMsg(null)
  }

  const startVoice = async () => {
    if (!IS_LINKED || isConnecting) return
    if (await ensureMicrophone()) connect("voice")
  }

  const sendText = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || !IS_LINKED) return
    setMessages((prev) => [...prev, { id: uid(), role: "user", text: trimmed }])
    typedRef.current.push(trimmed)
    setInput("")
    if (isConnected) {
      conversation.sendUserMessage(trimmed)
    } else {
      pendingRef.current.push(trimmed)
      connect(mode)
    }
  }

  const statusLabel = !IS_LINKED
    ? "Not linked to ElevenLabs yet"
    : isConnecting
      ? "Connecting…"
      : isConnected
        ? mode === "voice"
          ? conversation.isSpeaking
            ? "Speaking…"
            : "Listening…"
          : "Online"
        : "Maintenance support"

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 font-sans md:bottom-6 md:right-6">
      <div
        role="dialog"
        aria-label={AGENT_NAME}
        aria-hidden={!isOpen}
        className={cn(
          "flex max-h-[min(560px,calc(100dvh-6rem))] w-[380px] max-w-[calc(100vw-2rem)] origin-bottom-right flex-col overflow-hidden rounded-lg border border-hmi-line bg-hmi-panel text-hmi-ink shadow-2xl transition-all duration-200",
          isOpen ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
        )}
      >
        <div className="flex items-center justify-between gap-3 bg-hmi-ink px-4 py-3 text-hmi-panel">
          <div className="flex items-center gap-3">
            <div className="relative size-10 shrink-0">
              <Image
                src="/triumph/tech-avatar.png"
                alt=""
                width={80}
                height={80}
                className="size-10 rounded-full object-cover ring-2 ring-hmi-panel/20"
              />
              <span
                className={cn(
                  "absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-hmi-ink",
                  isConnected ? "bg-hmi-warn" : "bg-hmi-panel/40",
                )}
                aria-hidden="true"
              />
            </div>
            <div>
              <p className="text-sm font-semibold leading-tight">{AGENT_NAME}</p>
              <p className="font-mono text-xs text-hmi-panel/70">{statusLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Tech Support Agent"
            className="flex size-8 items-center justify-center rounded-md text-hmi-panel/70 transition-colors hover:bg-hmi-panel/10 hover:text-hmi-panel"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex gap-1 border-b border-hmi-line bg-hmi p-1.5" role="tablist" aria-label="Support mode">
          {(["text", "voice"] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              aria-selected={mode === m}
              onClick={() => switchMode(m)}
              className={cn(
                "flex flex-1 items-center justify-center gap-2 rounded-md py-1.5 text-sm font-medium transition-colors",
                mode === m ? "bg-hmi-ink text-hmi-panel" : "text-hmi-ink/70 hover:bg-hmi-panel",
              )}
            >
              {m === "text" ? <MessageSquare className="size-4" /> : <Mic className="size-4" />}
              {m === "text" ? "Chat" : "Voice"}
            </button>
          ))}
        </div>

        {!IS_LINKED && (
          <p className="border-b border-hmi-line bg-hmi-warn/20 px-4 py-2 text-xs leading-relaxed">
            <span className="font-semibold">Draft:</span> this agent will be connected to ElevenLabs later. Controls are
            shown for look and feel only.
          </p>
        )}

        <div className="flex min-h-48 flex-1 flex-col gap-3 overflow-y-auto px-4 py-4" aria-live="polite">
          <div className="flex items-start gap-2.5">
            <img
              src="/triumph/tech-avatar.png"
              alt=""
              width={32}
              height={32}
              className="size-8 shrink-0 rounded-full object-cover"
            />
            <div className="flex max-w-[85%] flex-col gap-1 rounded-md border border-hmi-line bg-hmi px-3 py-2">
              <p className="text-base font-semibold">Hello {firstName},</p>
              <p className="text-sm leading-relaxed text-hmi-ink/80">
                {messages.length === 0
                  ? "how can I help today? Ask about shuttle faults, charging, lifts, VTUs, sizer, sensors, or lights. I can walk you through maintenance procedures step by step."
                  : "welcome back. Pick up where we left off below."}
              </p>
            </div>
          </div>
          {messages.length === 0 ? (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={!IS_LINKED}
                    onClick={() => {
                      switchMode("text")
                      sendText(prompt)
                    }}
                    className="rounded-md border border-hmi-line bg-hmi px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-hmi-ink disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={cn(
                  "max-w-[85%] rounded-md px-3 py-2 text-sm leading-relaxed",
                  m.role === "user" ? "self-end bg-hmi-ink text-hmi-panel" : "self-start border border-hmi-line bg-hmi",
                )}
              >
                {m.text}
              </div>
            ))
          )}
          <div ref={endRef} />
        </div>

        {errorMsg && (
          <p role="alert" className="border-t border-hmi-line bg-hmi-alarm/10 px-4 py-2 text-xs text-hmi-alarm">
            {errorMsg}
          </p>
        )}

        {mode === "voice" ? (
          <div className="flex items-center gap-2 border-t border-hmi-line p-3">
            {isConnected || isConnecting ? (
              <>
                <button
                  type="button"
                  onClick={() => isConnected && conversation.setMuted(!conversation.isMuted)}
                  disabled={!isConnected}
                  aria-label={conversation.isMuted ? "Unmute microphone" : "Mute microphone"}
                  className="flex size-11 items-center justify-center rounded-md border border-hmi-line bg-hmi transition-colors hover:border-hmi-ink disabled:opacity-60"
                >
                  {conversation.isMuted ? <MicOff className="size-4" /> : <Mic className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={disconnect}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-hmi-alarm text-sm font-semibold text-hmi-panel"
                >
                  {isConnecting ? <Loader2 className="size-4 animate-spin" /> : <PhoneOff className="size-4" />}
                  {isConnecting ? "Connecting…" : "End call"}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={startVoice}
                disabled={!IS_LINKED}
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-hmi-ink text-sm font-semibold text-hmi-panel transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Phone className="size-4" />
                Start voice support
              </button>
            )}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendText(input)
            }}
            className="flex items-center gap-2 border-t border-hmi-line p-3"
          >
            <label htmlFor="tech-support-input" className="sr-only">
              Describe the maintenance issue
            </label>
            <input
              id="tech-support-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={!IS_LINKED}
              placeholder={IS_LINKED ? "Describe the issue…" : "Available once linked"}
              className="h-11 flex-1 rounded-md border border-hmi-line bg-hmi px-3 text-sm placeholder:text-hmi-ink/50 focus:border-hmi-ink focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!IS_LINKED || !input.trim()}
              aria-label="Send message"
              className="flex size-11 items-center justify-center rounded-md bg-hmi-ink text-hmi-panel transition-opacity disabled:opacity-40"
            >
              <Send className="size-4" />
            </button>
          </form>
        )}
      </div>

      {isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-expanded={isOpen}
          aria-label="Close Tech Support Agent"
          className="pointer-events-auto flex h-12 items-center gap-2 rounded-md border border-hmi-ink bg-hmi-ink px-4 text-sm font-semibold text-hmi-panel shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <X className="size-4" />
          Close
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            setIsOpen(true)
            setHasOpened(true)
          }}
          aria-expanded={isOpen}
          aria-label="Open Tech Support Agent"
          className={cn(
            "group pointer-events-auto flex items-center gap-3 rounded-full border border-hmi-ink bg-hmi-ink py-1.5 pl-1.5 pr-5 text-hmi-panel shadow-lg",
            !hasOpened && "tech-hop",
          )}
        >
          <span className="relative size-12 shrink-0">
            {!hasOpened && (
              <span className="tech-ring absolute inset-0 rounded-full bg-hmi-warn" aria-hidden="true" />
            )}
            <Image
              src="/triumph/tech-avatar.png"
              alt=""
              width={96}
              height={96}
              priority
              className="relative size-12 rounded-full object-cover ring-2 ring-hmi-panel/30 transition-transform group-hover:scale-105"
            />
            <span
              className="absolute bottom-0 right-0 size-3 rounded-full bg-hmi-ok ring-2 ring-hmi-ink"
              aria-hidden="true"
            />
          </span>
          <span className="flex flex-col items-start text-left leading-tight">
            <span className="text-sm font-semibold">Tech Support</span>
            <span className="font-mono text-xs text-hmi-panel/70">Need help? Ask me</span>
          </span>
        </button>
      )}
    </div>
  )
}
