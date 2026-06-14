import { Database, BrainCircuit, Forklift, Layers, Bot } from "lucide-react"

type FlowNode = {
  label: string
  sub: string
  icon: typeof Database
  brand?: boolean
  tag: string
}

const nodes: FlowNode[] = [
  { label: "ERP / Customer WMS", sub: "Orders & inventory data", icon: Database, tag: "Input" },
  { label: "TRAK-iT", sub: "AI Warehouse Control System", icon: BrainCircuit, brand: true, tag: "Orchestration" },
  { label: "FORK-iT", sub: "Autonomous forklifts", icon: Forklift, tag: "Execution" },
  { label: "Pallet Shuttle", sub: "High-density storage", icon: Layers, tag: "Execution" },
  { label: "PiK-Pods", sub: "Goods-to-person picking", icon: Bot, tag: "Execution" },
]

function Connector({ delay }: { delay: number }) {
  return (
    <div className="flex items-center justify-center lg:flex-1" aria-hidden="true">
      {/* Mobile: vertical connector */}
      <div className="lg:hidden relative h-9 w-px bg-gradient-to-b from-accent/70 to-primary/70 overflow-hidden">
        <span
          className="ai-pulse-v absolute left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_2px] shadow-accent"
          style={{ animationDelay: `${delay}s` }}
        />
      </div>
      {/* Desktop: horizontal connector */}
      <div className="hidden lg:block relative h-px w-full bg-gradient-to-r from-accent/70 to-primary/70 overflow-hidden">
        <span
          className="ai-pulse-h absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_12px_2px] shadow-accent"
          style={{ animationDelay: `${delay}s` }}
        />
      </div>
    </div>
  )
}

export function TrakItFlow() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-section-dark p-6 sm:p-10">
      {/* Animated grid backdrop */}
      <div className="ai-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, oklch(0.62 0.22 250 / 0.25), transparent 60%)",
        }}
      />

      <div className="relative flex flex-col lg:flex-row lg:items-stretch">
        {nodes.map((node, index) => (
          <div key={node.label} className="contents">
            <div className="flex flex-col items-center text-center lg:w-44 xl:w-48 flex-shrink-0">
              <span
                className={`mb-3 text-[10px] font-semibold uppercase tracking-widest ${
                  node.brand ? "text-primary-foreground/90" : "text-white/40"
                }`}
              >
                {node.tag}
              </span>
              <div
                className={`relative flex w-full flex-col items-center gap-3 rounded-2xl border px-4 py-6 backdrop-blur-sm ${
                  node.brand
                    ? "ai-node-brand border-primary/40 bg-primary/15"
                    : "ai-node border-white/10 bg-white/5"
                }`}
              >
                {node.brand && (
                  <span className="absolute -top-2 right-3 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                    AI
                  </span>
                )}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${
                    node.brand ? "bg-accent/20" : "bg-accent/10"
                  }`}
                >
                  <node.icon className={`h-7 w-7 ${node.brand ? "text-accent" : "text-accent"}`} />
                </div>
                <div>
                  <div className="text-sm font-bold text-white sm:text-base">{node.label}</div>
                  <div className="mt-1 text-xs text-white/60">{node.sub}</div>
                </div>
              </div>
            </div>
            {index < nodes.length - 1 && <Connector delay={index * 0.5} />}
          </div>
        ))}
      </div>

      <p className="relative mt-8 text-center text-sm text-white/60">
        Orders flow in, TRAK-iT decides, and every robot executes in sync — one intelligent loop from data to dock.
      </p>
    </div>
  )
}
