import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Warehouse Robotics News & Pallet Shuttle Automation Trends",
  description: "Learn about trends in Pallet Shuttle technologies and automated warehousing solutions that can help streamline your business.",
}

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
