import type { Metadata } from "next"
import { LiveMap } from "@/components/triumph/live-map"

export const metadata: Metadata = {
  title: "Live Map",
}

export default function TriumphMapPage() {
  return <LiveMap />
}
