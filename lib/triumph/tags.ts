// Draft mock data shaped like Ignition tags. Replace with a live feed
// (Ignition WebDev / REST endpoint) once the tag provider is wired up.

export type TagDataType = "Boolean" | "Int4" | "Float4" | "String"
export type TagQuality = "Good" | "Bad" | "Uncertain"
export type TagState = "normal" | "active" | "ok" | "warn" | "alarm"

export interface Tag {
  path: string
  name: string
  value: string | number | boolean
  unit?: string
  dataType: TagDataType
  quality: TagQuality
  state: TagState
}

export interface TagGroup {
  name: string
  tags: Tag[]
}

export type SectionId = "shuttles" | "vtu" | "sizer" | "sensors" | "lights"

export interface TagSection {
  id: SectionId
  title: string
  provider: string
  groups: TagGroup[]
}

const PROVIDER = "[default]Triumph"

function tag(
  folder: string,
  name: string,
  value: Tag["value"],
  dataType: TagDataType,
  options: Partial<Pick<Tag, "unit" | "quality" | "state">> = {},
): Tag {
  return {
    path: `${PROVIDER}/${folder}/${name}`,
    name,
    value,
    dataType,
    unit: options.unit,
    quality: options.quality ?? "Good",
    state: options.state ?? "normal",
  }
}

export interface ShuttleSnapshot {
  id: string
  lane: string
  positionMm: number
  laneLengthMm: number
  batteryPct: number
  status: "Idle" | "Working" | "Charging" | "VTU Mode" | "Offline for Maintenance" | "Faulted"
  mode: "Auto" | "Manual"
  palletPresent: boolean
  faultCode: number
}

export const shuttles: ShuttleSnapshot[] = [
  { id: "SH-01", lane: "L-101", positionMm: 4200, laneLengthMm: 24000, batteryPct: 82, status: "Working", mode: "Auto", palletPresent: true, faultCode: 0 },
  { id: "SH-02", lane: "L-102", positionMm: 0, laneLengthMm: 24000, batteryPct: 46, status: "Charging", mode: "Auto", palletPresent: false, faultCode: 0 },
  { id: "SH-03", lane: "L-103", positionMm: 12000, laneLengthMm: 24000, batteryPct: 71, status: "VTU Mode", mode: "Auto", palletPresent: true, faultCode: 0 },
  { id: "SH-04", lane: "L-104", positionMm: 24000, laneLengthMm: 24000, batteryPct: 64, status: "Offline for Maintenance", mode: "Manual", palletPresent: false, faultCode: 0 },
  { id: "SH-05", lane: "L-105", positionMm: 17650, laneLengthMm: 24000, batteryPct: 77, status: "Working", mode: "Auto", palletPresent: true, faultCode: 0 },
  { id: "SH-06", lane: "L-106", positionMm: 0, laneLengthMm: 24000, batteryPct: 58, status: "Charging", mode: "Auto", palletPresent: false, faultCode: 0 },
]

function shuttleState(s: ShuttleSnapshot): TagState {
  return s.status === "Faulted" ? "alarm" : "ok"
}

export const tagSections: TagSection[] = [
  {
    id: "shuttles",
    title: "Shuttles",
    provider: `${PROVIDER}/Shuttles`,
    groups: shuttles.map((s) => {
      const folder = `Shuttles/${s.id}`
      return {
        name: s.id,
        tags: [
          tag(folder, "Status", s.status, "String", { state: shuttleState(s) }),
          tag(folder, "Mode", s.mode, "String"),
          tag(folder, "Lane", s.lane, "String"),
          tag(folder, "Position", s.positionMm, "Int4", { unit: "mm" }),
          tag(folder, "Battery", s.batteryPct, "Int4", { unit: "%", state: s.batteryPct < 20 ? "alarm" : s.batteryPct < 35 ? "warn" : "normal" }),
          tag(folder, "PalletPresent", s.palletPresent, "Boolean"),
          tag(folder, "FaultCode", s.faultCode, "Int4", { state: s.faultCode ? "alarm" : "normal" }),
        ],
      }
    }),
  },
  {
    id: "vtu",
    title: "VTU",
    provider: `${PROVIDER}/VTU`,
    groups: [
      {
        name: "VTU-01",
        tags: [
          tag("VTU/VTU-01", "Status", "Running", "String", { state: "active" }),
          tag("VTU/VTU-01", "CurrentLevel", 3, "Int4"),
          tag("VTU/VTU-01", "TargetLevel", 5, "Int4"),
          tag("VTU/VTU-01", "CarriageHeight", 6420, "Int4", { unit: "mm" }),
          tag("VTU/VTU-01", "LoadPresent", true, "Boolean"),
          tag("VTU/VTU-01", "GateInterlock", true, "Boolean"),
        ],
      },
      {
        name: "VTU-02",
        tags: [
          tag("VTU/VTU-02", "Status", "Idle", "String"),
          tag("VTU/VTU-02", "CurrentLevel", 1, "Int4"),
          tag("VTU/VTU-02", "TargetLevel", 1, "Int4"),
          tag("VTU/VTU-02", "CarriageHeight", 0, "Int4", { unit: "mm" }),
          tag("VTU/VTU-02", "LoadPresent", false, "Boolean"),
          tag("VTU/VTU-02", "GateInterlock", false, "Boolean", { state: "warn" }),
        ],
      },
    ],
  },
  {
    id: "sizer",
    title: "Sizer",
    provider: `${PROVIDER}/Sizer`,
    groups: [
      {
        name: "Sizer-01",
        tags: [
          tag("Sizer/Sizer-01", "LastResult", "Pass", "String"),
          tag("Sizer/Sizer-01", "Height", 1612, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-01", "Width", 1016, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-01", "Length", 1219, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-01", "Weight", 842.5, "Float4", { unit: "kg" }),
          tag("Sizer/Sizer-01", "OverhangFront", false, "Boolean"),
          tag("Sizer/Sizer-01", "OverhangRear", true, "Boolean", { state: "warn" }),
          tag("Sizer/Sizer-01", "RejectsToday", 7, "Int4"),
          tag("Sizer/Sizer-01", "PalletsToday", 412, "Int4"),
        ],
      },
      {
        name: "Sizer-02",
        tags: [
          tag("Sizer/Sizer-02", "LastResult", "Pass", "String"),
          tag("Sizer/Sizer-02", "Height", 1498, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-02", "Width", 1016, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-02", "Length", 1219, "Int4", { unit: "mm" }),
          tag("Sizer/Sizer-02", "Weight", 768.0, "Float4", { unit: "kg" }),
          tag("Sizer/Sizer-02", "OverhangFront", false, "Boolean"),
          tag("Sizer/Sizer-02", "OverhangRear", false, "Boolean"),
          tag("Sizer/Sizer-02", "RejectsToday", 3, "Int4"),
          tag("Sizer/Sizer-02", "PalletsToday", 388, "Int4"),
        ],
      },
    ],
  },
  {
    id: "sensors",
    title: "Sensors",
    provider: `${PROVIDER}/Sensors`,
    groups: [
      {
        name: "Photo eyes",
        tags: [
          tag("Sensors/PhotoEyes", "PE-101", false, "Boolean"),
          tag("Sensors/PhotoEyes", "PE-102", true, "Boolean", { state: "active" }),
          tag("Sensors/PhotoEyes", "PE-103", false, "Boolean"),
          tag("Sensors/PhotoEyes", "PE-104", false, "Boolean", { quality: "Bad", state: "alarm" }),
        ],
      },
      {
        name: "Safety",
        tags: [
          tag("Sensors/Safety", "EStopCircuit", "Healthy", "String"),
          tag("Sensors/Safety", "LightCurtain-01", "Clear", "String"),
          tag("Sensors/Safety", "MaintenanceGate", "Closed", "String"),
        ],
      },
      {
        name: "Environment",
        tags: [
          tag("Sensors/Environment", "AmbientTemp", -18.4, "Float4", { unit: "°C" }),
          tag("Sensors/Environment", "Humidity", 41, "Int4", { unit: "%" }),
        ],
      },
    ],
  },
  {
    id: "lights",
    title: "Lights",
    provider: `${PROVIDER}/Lights`,
    groups: [
      {
        name: "Stack lights",
        tags: [
          tag("Lights/StackLights", "SL-01", "Green", "String"),
          tag("Lights/StackLights", "SL-02", "Amber", "String", { state: "warn" }),
          tag("Lights/StackLights", "SL-03", "Red", "String", { state: "alarm" }),
        ],
      },
      {
        name: "Zones",
        tags: [
          tag("Lights/Zones", "Aisle-A", true, "Boolean", { state: "active" }),
          tag("Lights/Zones", "Aisle-B", true, "Boolean", { state: "active" }),
          tag("Lights/Zones", "Aisle-C", false, "Boolean"),
          tag("Lights/Zones", "MaintenanceBeacon", false, "Boolean"),
        ],
      },
    ],
  },
]

export function formatTagValue(t: Pick<Tag, "value" | "unit">) {
  if (typeof t.value === "boolean") return t.value ? "TRUE" : "FALSE"
  if (typeof t.value === "number") {
    const n = t.value.toLocaleString("en-US", { maximumFractionDigits: 1 })
    return t.unit ? `${n} ${t.unit}` : n
  }
  return t.value
}
