export type Simulation = {
  slug: string
  title: string
  summary: string
  description: string
  image: string
  /** In-world or web URL that launches the simulation. Leave empty until it's ready. */
  launchUrl: string
}

export const SIMULATIONS: Simulation[] = [
  {
    slug: "4d-pallet-shuttle",
    title: "4D Pallet Shuttle System",
    summary: "Walk a full high-density rack while the shuttle moves pallets in all four directions.",
    description:
      "A full-scale rack system with the 4D pallet shuttle running live store and retrieve cycles. Use it to show visitors how the shuttle changes lanes and levels without forklifts entering the rack.",
    image: "/images/4d-pallet-shuttle.png",
    launchUrl: "",
  },
  {
    slug: "agv-fleet",
    title: "AGV Fleet Operations",
    summary: "Watch a mixed AGV fleet move loads between receiving, storage and shipping.",
    description:
      "A warehouse floor with a coordinated fleet of automated guided vehicles. It shows traffic management, handoffs to the rack and how throughput scales as vehicles are added.",
    image: "/images/agv-lineup.png",
    launchUrl: "",
  },
  {
    slug: "autonomous-charging",
    title: "Autonomous Charging",
    summary: "See shuttles return to charge on their own and rejoin the queue without downtime.",
    description:
      "Focuses on battery management: shuttles monitor their own charge, dock at charging points between tasks and return to work, keeping the system running around the clock.",
    image: "/images/autonomous-charging.png",
    launchUrl: "",
  },
  {
    slug: "layer-picking",
    title: "Layer Picking Cell",
    summary: "A layer picking station building mixed pallets straight from storage.",
    description:
      "A picking cell fed directly by the shuttle system. It shows how full layers are pulled from source pallets to build mixed customer orders with minimal handling.",
    image: "/images/app-layer-picking.jpg",
    launchUrl: "",
  },
]

export function getSimulation(slug: string) {
  return SIMULATIONS.find((simulation) => simulation.slug === slug)
}
