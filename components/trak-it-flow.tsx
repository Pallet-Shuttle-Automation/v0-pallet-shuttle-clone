import { Database, BrainCircuit, Forklift, Layers, Bot } from "lucide-react"

type FlowNode = {
  label: string
  sub: string
  icon: typeof Database
  brand?: boolean
  tag: string
}

const inputNode: FlowNode = {
  label: "ERP / Customer WMS",
  sub: "Orders & inventory data",
  icon: Database,
  tag: "Input",
}

const brainNode: FlowNode = {
  label: "TRAK-iT",
  sub: "AI Warehouse Control System",
  icon: BrainCircuit,
  brand: true,
  tag: "Orchestration",
}

const executionNodes: FlowNode[] = [
  { label: "FORK-iT", sub: "Autonomous forklifts", icon: Forklift, tag: "Execution" },
  { label: "Pallet Shuttle", sub: "High-density storage", icon: Layers, tag: "Execution" },
  { label: "PiK-Pods", sub: "Goods-to-person picking", icon: Bot, tag: "Execution" },
]

function NodeCard({ node }: { node: FlowNode }) {
  return (
    <div className="flex w-full flex-col items-center text-center">
      <span
        className={`mb-3 text-[10px] font-semibold uppercase tracking-widest ${
          node.brand ? "text-primary-foreground/90" : "text-white/40"
        }`}
      >
        {node.tag}
      </span>
      <div
        className={`relative flex w-full flex-col items-center gap-2.5 rounded-2xl border px-3 py-4 backdrop-blur-sm ${
          node.brand ? "ai-node-brand border-primary/40 bg-primary/15" : "ai-node border-white/10 bg-white/5"
        }`}
      >
        {node.brand && (
          <span className="absolute -top-2 right-3 rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
            AI
          </span>
        )}
        <div
          className={`flex items-center justify-center rounded-xl ${
            node.brand ? "h-14 w-14 bg-accent/20" : "h-11 w-11 bg-accent/10"
          }`}
        >
          <node.icon className={`${node.brand ? "h-7 w-7" : "h-6 w-6"} text-accent`} />
        </div>
        <div>
          <div className={`font-bold text-white ${node.brand ? "text-base sm:text-lg" : "text-sm"}`}>
            {node.label}
          </div>
          <div className="mt-0.5 text-xs text-white/60">{node.sub}</div>
        </div>
      </div>
    </div>
  )
}

function VerticalConnector({ delay = 0 }: { delay?: number }) {
  return (
    <div className="flex h-8 items-center justify-center" aria-hidden="true">
      <div className="relative h-full w-0.5 overflow-hidden rounded-full bg-gradient-to-b from-accent/40 via-accent/70 to-primary/60">
        <span
          className="ai-pulse-v absolute left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_3px] shadow-accent"
          style={{ animationDelay: `${delay}s` }}
        />
        <span
          className="ai-pulse-v absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_2px] shadow-accent"
          style={{ animationDelay: `${delay + 1.1}s` }}
        />
      </div>
    </div>
  )
}

export function TrakItFlow() {
  return (
    <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-section-dark p-5 sm:p-8">
      {/* Animated grid backdrop */}
      <div className="ai-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, oklch(0.62 0.22 250 / 0.25), transparent 60%)",
        }}
      />

      <div className="relative mx-auto flex max-w-md flex-col items-center">
        {/* Input */}
        <div className="w-64">
          <NodeCard node={inputNode} />
        </div>

        <VerticalConnector delay={0} />

        {/* AI brain */}
        <div className="w-72">
          <NodeCard node={brainNode} />
        </div>
      </div>

      {/* Branch from TRAK-iT down to the three execution systems */}
      <div className="relative mx-auto mt-0 max-w-5xl">
        {/* Trunk + branching connectors */}
        <div className="flex flex-col items-center" aria-hidden="true">
          <VerticalConnector delay={0.4} />
        </div>
        <div className="relative mb-2 hidden h-6 sm:block" aria-hidden="true">
          {/* Horizontal bus connecting the three columns */}
          <div className="absolute left-1/6 right-1/6 top-0 h-0.5 overflow-hidden rounded-full bg-gradient-to-r from-primary/70 via-accent/70 to-primary/70">
            <span className="ai-pulse-h absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_10px_2px] shadow-accent" />
            <span
              className="ai-pulse-h absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_2px] shadow-accent"
              style={{ animationDelay: "1.3s" }}
            />
          </div>
          {/* Drop lines into each column with traveling pulses */}
          <div className="absolute left-1/6 top-0 h-6 w-0.5 overflow-hidden bg-accent/60">
            <span className="ai-pulse-v absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_2px] shadow-accent" style={{ animationDelay: "0.2s" }} />
          </div>
          <div className="absolute left-1/2 top-0 h-6 w-0.5 -translate-x-1/2 overflow-hidden bg-accent/60">
            <span className="ai-pulse-v absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_2px] shadow-accent" style={{ animationDelay: "0.5s" }} />
          </div>
          <div className="absolute right-1/6 top-0 h-6 w-0.5 overflow-hidden bg-accent/60">
            <span className="ai-pulse-v absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_2px] shadow-accent" style={{ animationDelay: "0.8s" }} />
          </div>
        </div>

        {/* Execution nodes: side-by-side on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-6">
          {executionNodes.map((node, index) => (
            <div key={node.label} className="flex flex-col items-center">
              {/* Mobile branch connector above each card */}
              <div className="sm:hidden">
                <VerticalConnector delay={index * 0.3} />
              </div>
              <NodeCard node={node} />
            </div>
          ))}
        </div>
      </div>

      <p className="relative mt-8 text-center text-sm text-white/60">
        Orders flow in, TRAK-iT decides, and every robot executes in sync — one intelligent loop from data to dock.
      </p>
    </div>
  )
}
