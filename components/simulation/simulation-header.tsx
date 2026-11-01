import Link from "next/link"
import { Clapperboard } from "lucide-react"

export function SimulationHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-4">
        <Link href="/simulation" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
          <Clapperboard className="size-5 text-primary" aria-hidden="true" />
          Simulation
        </Link>
      </div>
    </header>
  )
}
