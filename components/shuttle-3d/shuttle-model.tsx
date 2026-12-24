"use client"

import { useLayoutEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF } from "@react-three/drei"
import * as THREE from "three"

export const SHUTTLE_MODEL_URL = "/models/wide-body-shuttle.glb"

export type MotionMode = "spin" | "orbit"

type Wheel = {
  pivot: THREE.Group
  axis: "x" | "y"
  radius: number
  position: THREE.Vector3
}

type ShuttleModelProps = {
  playing: boolean
  mode: MotionMode
  speed: number
  /** Shuttle length in scene units after normalization. */
  length?: number
  /** Orbit radius in scene units when driving in a circle. */
  orbitRadius?: number
}

// The source CAD export names materials after AutoCAD color indices; map each to a physically based finish.
function createMaterials() {
  return {
    "203,210,239": new THREE.MeshPhysicalMaterial({
      name: "brushed-steel",
      color: new THREE.Color("#c4cad3"),
      metalness: 0.9,
      roughness: 0.32,
      clearcoat: 0.25,
      clearcoatRoughness: 0.4,
      envMapIntensity: 1.1,
    }),
    "250": new THREE.MeshPhysicalMaterial({
      name: "polyurethane",
      color: new THREE.Color("#1b1c1f"),
      metalness: 0,
      roughness: 0.78,
      sheen: 0.3,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color("#3a3d44"),
    }),
    red: new THREE.MeshPhysicalMaterial({
      name: "safety-red-powdercoat",
      color: new THREE.Color("#b3141c"),
      metalness: 0.15,
      roughness: 0.42,
      clearcoat: 0.7,
      clearcoatRoughness: 0.18,
    }),
    "50": new THREE.MeshPhysicalMaterial({
      name: "safety-yellow",
      color: new THREE.Color("#e8b100"),
      metalness: 0.1,
      roughness: 0.4,
      clearcoat: 0.5,
    }),
    "0,192,0": new THREE.MeshStandardMaterial({
      name: "status-led",
      color: new THREE.Color("#0c3a12"),
      emissive: new THREE.Color("#2bff5a"),
      emissiveIntensity: 2.4,
      roughness: 0.2,
      toneMapped: false,
    }),
    BYBLOCK: new THREE.MeshPhysicalMaterial({
      name: "sensor-lens",
      color: new THREE.Color("#0a0c10"),
      metalness: 0.2,
      roughness: 0.05,
      clearcoat: 1,
    }),
    "230": new THREE.MeshStandardMaterial({
      name: "warning-beacon",
      color: new THREE.Color("#3a1d00"),
      emissive: new THREE.Color("#ff8a1f"),
      emissiveIntensity: 1.8,
      roughness: 0.3,
      toneMapped: false,
    }),
  } as Record<string, THREE.Material>
}

export function ShuttleModel({ playing, mode, speed, length = 4, orbitRadius = 1.6 }: ShuttleModelProps) {
  const { scene } = useGLTF(SHUTTLE_MODEL_URL)
  const yawGroup = useRef<THREE.Group>(null)
  const yaw = useRef(0)

  const { model, wheels, scale, lift } = useMemo(() => {
    const root = scene.clone(true)
    const materials = createMaterials()
    root.updateMatrixWorld(true)

    const found: Wheel[] = []
    const wheelNodes: { node: THREE.Object3D; axis: "x" | "y" }[] = []
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.isMesh) {
        const sourceName = (mesh.material as THREE.Material).name
        mesh.material = materials[sourceName] ?? materials["203,210,239"]
        mesh.castShadow = true
        mesh.receiveShadow = true
      }
      const wheelMatch = /^Wheel_([XY])_\d+$/.exec(obj.name)
      if (wheelMatch) wheelNodes.push({ node: obj, axis: wheelMatch[1] === "X" ? "x" : "y" })
    })

    for (const { node, axis } of wheelNodes) {
      const parent = node.parent as THREE.Object3D
      const box = new THREE.Box3().setFromObject(node)
      const worldCenter = box.getCenter(new THREE.Vector3())
      const size = box.getSize(new THREE.Vector3())

      // Re-pivot around the true wheel center so rotation is concentric regardless of quantization offsets.
      const pivot = new THREE.Group()
      pivot.name = `${node.name}_pivot`
      pivot.position.copy(parent.worldToLocal(worldCenter.clone()))
      parent.add(pivot)
      pivot.updateMatrixWorld(true)
      pivot.attach(node)

      found.push({ pivot, axis, radius: size.z / 2, position: worldCenter })
    }

    const bounds = new THREE.Box3().setFromObject(root)
    const extent = bounds.getSize(new THREE.Vector3())
    const center = bounds.getCenter(new THREE.Vector3())
    root.position.sub(center)
    for (const wheel of found) wheel.position.sub(center)

    const s = length / Math.max(extent.x, extent.y)
    return { model: root, wheels: found, scale: s, lift: (extent.z / 2) * s }
  }, [scene, length])

  useLayoutEffect(() => {
    yaw.current = 0
  }, [mode])

  useFrame((_, rawDelta) => {
    const group = yawGroup.current
    if (!group || !playing) return
    const delta = Math.min(rawDelta, 1 / 20)

    const yawRate = (mode === "spin" ? 0.45 : 0.32) * speed
    yaw.current += yawRate * delta

    // Rigid-body velocity of each wheel center in model space (Z up), so wheels roll with the motion.
    const forward = mode === "orbit" ? (orbitRadius / scale) * yawRate : 0

    if (mode === "orbit") {
      group.position.set(Math.sin(yaw.current) * orbitRadius, 0, Math.cos(yaw.current) * orbitRadius)
    } else {
      group.position.set(0, 0, 0)
    }
    group.rotation.y = yaw.current

    for (const wheel of wheels) {
      const vx = forward - yawRate * wheel.position.y
      const vy = yawRate * wheel.position.x
      if (wheel.axis === "y") wheel.pivot.rotation.y += (vx / wheel.radius) * delta
      else wheel.pivot.rotation.x -= (vy / wheel.radius) * delta
    }
  })

  return (
    <group ref={yawGroup}>
      <group position={[0, lift, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={scale}>
        <primitive object={model} />
      </group>
    </group>
  )
}

useGLTF.preload(SHUTTLE_MODEL_URL)
