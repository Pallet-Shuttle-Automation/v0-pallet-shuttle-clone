"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"
import type { StorageLocation } from "@/lib/freeman/system"

export function InventoryTable({
  locations,
  onLocate,
}: {
  locations: StorageLocation[]
  onLocate: (id: string) => void
}) {
  const [query, setQuery] = useState("")
  const stored = useMemo(() => locations.filter((l) => l.pallet), [locations])
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return stored
    return stored.filter((l) =>
      [l.id, l.pallet!.lpn, l.pallet!.sku, l.pallet!.description].some((v) => v.toLowerCase().includes(q)),
    )
  }, [stored, query])

  const total = locations.filter((l) => l.status !== "blocked").length
  const utilization = total ? Math.round((stored.length / total) * 100) : 0

  return (
    <section aria-labelledby="inventory-heading" className="flex flex-col gap-4 rounded-md border border-hmi-line bg-hmi-panel p-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="inventory-heading" className="text-base font-bold">Current Inventory</h2>
          <p className="text-xs text-hmi-ink/60">
            {stored.length} pallets stored in {total} usable locations ({utilization}% full)
          </p>
        </div>
        <label className="flex min-h-11 w-full items-center gap-2 rounded-md border border-hmi-line bg-hmi px-3 sm:w-72">
          <Search className="size-4 text-hmi-ink/50" aria-hidden="true" />
          <span className="sr-only">Search inventory</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SKU, LPN, location"
            className="w-full bg-transparent text-sm outline-none placeholder:text-hmi-ink/40"
          />
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-hmi-line text-xs uppercase tracking-wider text-hmi-ink/60">
            <tr>
              <th scope="col" className="py-2 pr-3 font-semibold">Location</th>
              <th scope="col" className="py-2 pr-3 font-semibold">LPN</th>
              <th scope="col" className="py-2 pr-3 font-semibold">SKU</th>
              <th scope="col" className="py-2 pr-3 font-semibold">Description</th>
              <th scope="col" className="py-2 pr-3 font-semibold">Stored</th>
              <th scope="col" className="py-2 font-semibold"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((l) => (
              <tr key={l.id} className="border-b border-hmi-line/60">
                <td className="py-2 pr-3 font-mono font-semibold">{l.id}</td>
                <td className="py-2 pr-3 font-mono">{l.pallet!.lpn}</td>
                <td className="py-2 pr-3 font-mono">{l.pallet!.sku}</td>
                <td className="py-2 pr-3">{l.pallet!.description}</td>
                <td className="py-2 pr-3 font-mono text-hmi-ink/70">{l.pallet!.storedAt}</td>
                <td className="py-2 text-right">
                  <button
                    type="button"
                    onClick={() => onLocate(l.id)}
                    className="min-h-10 rounded border border-hmi-ink/30 px-3 text-xs font-bold hover:bg-hmi-ink hover:text-hmi-panel"
                  >
                    Show on map
                  </button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-hmi-ink/60">No pallets match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
