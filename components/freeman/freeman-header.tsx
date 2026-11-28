import Image from "next/image"

export function FreemanHeader() {
  return (
    <header className="border-b border-hmi-line bg-hmi-panel">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
        <div className="flex items-center gap-4">
          <Image
            src="/images/freeman-logo.png"
            alt="Freeman"
            width={420}
            height={220}
            priority
            className="h-14 w-auto mix-blend-multiply md:h-20"
          />
          <div className="hidden border-l border-hmi-line pl-4 sm:block">
            <p className="text-xs font-semibold uppercase tracking-widest text-hmi-ink/60">Operator Console</p>
            <h1 className="text-lg font-bold leading-tight">4D Lite System</h1>
          </div>
        </div>
        <div className="notranslate flex shrink-0 items-center gap-2">
          <span className="text-[10px] font-semibold uppercase leading-none tracking-widest text-hmi-ink/70 md:text-xs">
            Powered by
          </span>
          <Image
            src="/images/trak-it-logo.png"
            alt="Trak-IT Warehouse Control System"
            width={240}
            height={96}
            className="h-9 w-auto md:h-12"
          />
        </div>
      </div>
    </header>
  )
}
