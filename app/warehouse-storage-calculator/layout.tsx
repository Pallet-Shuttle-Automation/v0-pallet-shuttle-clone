import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Warehouse Storage Calculator | Pallet Position & Budget Estimator",
  description: "Calculate pallet positions, storage capacity, and budget estimates for pallet shuttle, selective racking, drive-in, and more. Warehouse space planning tool.",
}

export default function CalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
