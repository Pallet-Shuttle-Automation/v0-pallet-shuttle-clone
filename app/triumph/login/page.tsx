import type { Metadata } from "next"
import Image from "next/image"
import { redirect } from "next/navigation"
import { TriumphLoginForm } from "@/components/triumph/triumph-login-form"
import { getTriumphUser } from "@/lib/triumph/auth"
import { TRIUMPH_USERS, safeTriumphNext } from "@/lib/triumph/session"

export const metadata: Metadata = {
  title: "Sign in",
}

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export default async function TriumphLoginPage({ searchParams }: Props) {
  const query = await searchParams
  const next = safeTriumphNext(Array.isArray(query.next) ? query.next[0] : query.next)

  if (await getTriumphUser()) redirect(next)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="flex w-full max-w-md flex-col overflow-hidden rounded-lg border border-hmi-line bg-hmi-panel">
        <div className="flex items-center justify-between gap-4 border-b border-hmi-line px-6 py-5">
          <Image
            src="/images/triumph-foods-logo.png"
            alt="Triumph Foods"
            width={278}
            height={67}
            priority
            className="h-9 w-auto"
          />
          <div translate="no" className="notranslate flex items-center gap-2">
            <span className="text-[10px] font-semibold uppercase leading-none tracking-widest text-hmi-ink/70">
              Powered by
            </span>
            <Image
              src="/images/trak-it-logo.png"
              alt="TRAK-iT Warehouse Control System"
              width={1438}
              height={959}
              className="h-9 w-auto"
            />
          </div>
        </div>

        <div className="flex flex-col gap-6 px-6 py-6">
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-bold text-balance">Ignition Dashboard</h1>
            <p className="text-sm leading-relaxed text-hmi-ink/70">Sign in to view tags and shuttle controls.</p>
          </div>
          <TriumphLoginForm next={next} users={TRIUMPH_USERS} />
        </div>
      </div>
    </main>
  )
}
