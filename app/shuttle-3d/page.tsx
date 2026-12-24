import type { Metadata } from "next"
import { ShuttleShowcase } from "@/components/shuttle-3d/shuttle-showcase"

export const metadata: Metadata = {
  title: "Wide Body Shuttle 3D Model",
  description:
    "Explore an interactive, photorealistic 3D model of the Wide Body 4D pallet shuttle, with animated rolling wheels and full 360-degree rotation.",
  alternates: { canonical: "/shuttle-3d" },
}

export default function Shuttle3DPage() {
  return <ShuttleShowcase />
}
