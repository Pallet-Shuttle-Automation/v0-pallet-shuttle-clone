"use client"

import { ArrowDownToLine, ArrowUpFromLine, BatteryCharging, ListOrdered } from "lucide-react"
import { ConfirmCommand } from "@/components/triumph/confirm-command"
import { Switch } from "@/components/ui/switch"
import type { ShuttleStatus, StorageLocation } from "@/lib/freeman/system"
import { cn } from "@/lib/utils"

export function TaskPanel({
  location,
  shuttle,
  busy,
  onPutAway,
  onRetrieve,
  onSendToCharge,
  onAutoIndexing,
}: {
  location: StorageLocation | null
  shuttle: ShuttleStatus
  busy: boolean
  onPutAway: () => void
  onRetrieve: () => void
  onSendToCharge: () => void
  onAutoIndexing: (enabled: boolean) => void
}) {
  const shuttleBusy = busy || shuttle.state === "Working" || shuttle.state === "Faulted"
  const canPutAway = !!location && location.status === "empty" && !shuttleBusy && shuttle.state !== "Charging"
  const canRetrieve = !!location && location.status === "occupied" && !shuttleBusy && shuttle.state !== "Charging"

  return (
    <div className="flex flex-col gap-4">
      <section aria-labelledby="selected-heading" className="flex flex-col gap-3 rounded-md border border-hmi-line bg-hmi-panel p-4">
        <h2 id="selected-heading" className="text-base font-bold">Selected Location</h2>
        {location ? (
          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
            <dt className="text-hmi-ink/60">Location</dt>
            <dd className="font-mono font-bold">{location.id}</dd>
            <dt className="text-hmi-ink/60">Status</dt>
            <dd className="font-semibold capitalize">{location.status}</dd>
            {location.pallet && (
              <>
                <dt className="text-hmi-ink/60">LPN</dt>
                <dd className="font-mono">{location.pallet.lpn}</dd>
                <dt className="text-hmi-ink/60">SKU</dt>
                <dd className="font-mono">{location.pallet.sku}</dd>
                <dt className="col-span-2 pt-1 text-pretty text-hmi-ink/80">{location.pallet.description}</dt>
              </>
            )}
          </dl>
        ) : (
          <p className="text-sm text-hmi-ink/60">No location selected. Tap a slot on the map.</p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <ConfirmCommand
            title="Confirm put away"
            description={`Send shuttle to store the pallet at the I/O station into ${location?.id ?? ""}?`}
            confirmLabel="Put away"
            disabled={!canPutAway}
            onConfirm={onPutAway}
          >
            <ArrowDownToLine className="size-5 shrink-0" aria-hidden="true" />
            Put Away
          </ConfirmCommand>
          <ConfirmCommand
            title="Confirm retrieval"
            description={`Send shuttle to retrieve the pallet from ${location?.id ?? ""} to the I/O station?`}
            confirmLabel="Retrieve"
            disabled={!canRetrieve}
            onConfirm={onRetrieve}
          >
            <ArrowUpFromLine className="size-5 shrink-0" aria-hidden="true" />
            Retrieve
          </ConfirmCommand>
        </div>
      </section>

      <section aria-labelledby="shuttle-heading" className="flex flex-col gap-3 rounded-md border border-hmi-line bg-hmi-panel p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="shuttle-heading" className="text-base font-bold">{shuttle.id.replace(/(\d+)$/, " $1")}</h2>
          <span
            className={cn(
              "rounded px-2 py-0.5 text-xs font-bold uppercase",
              shuttle.state === "Idle" && "bg-hmi-line text-hmi-ink",
              shuttle.state === "Working" && "bg-hmi-active text-hmi-panel",
              shuttle.state === "Charging" && "bg-hmi-ok text-hmi-panel",
              shuttle.state === "Faulted" && "bg-hmi-alarm text-hmi-panel",
            )}
          >
            {shuttle.state}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs text-hmi-ink/60">
            <span>Battery</span>
            <span className="font-mono font-semibold text-hmi-ink">{Math.round(shuttle.batteryPct)}%</span>
          </div>
          <div
            className="h-3 overflow-hidden rounded-sm border border-hmi-line bg-hmi"
            role="progressbar"
            aria-label="Battery level"
            aria-valuenow={Math.round(shuttle.batteryPct)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className={cn("h-full transition-all", shuttle.batteryPct < 25 ? "bg-hmi-alarm" : "bg-hmi-ok")}
              style={{ width: `${shuttle.batteryPct}%` }}
            />
          </div>
        </div>

        <ConfirmCommand
          title="Send shuttle to charge"
          description="The shuttle will finish its current move, then travel to the charger and begin charging."
          confirmLabel="Send to charge"
          disabled={busy || shuttle.state === "Charging" || shuttle.state === "Faulted"}
          onConfirm={onSendToCharge}
        >
          <BatteryCharging className="size-5 shrink-0" aria-hidden="true" />
          Send to Charge
        </ConfirmCommand>

        <label className="flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-md border-2 border-hmi-line bg-hmi px-4 py-3">
          <span className="flex items-center gap-3">
            <ListOrdered className="size-5 shrink-0" aria-hidden="true" />
            <span className="flex flex-col">
              <span className="text-sm font-bold">Automatic Indexing</span>
              <span className="text-xs text-hmi-ink/60">
                {shuttle.autoIndexing ? "Shuttle advances to next location automatically" : "Operator selects each location"}
              </span>
            </span>
          </span>
          <Switch checked={shuttle.autoIndexing} disabled={busy} onCheckedChange={onAutoIndexing} />
        </label>
      </section>
    </div>
  )
}
