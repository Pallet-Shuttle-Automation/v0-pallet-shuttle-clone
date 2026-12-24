"use client"

import { useLayoutEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, useTexture } from "@react-three/drei"
import * as THREE from "three"

export const SHUTTLE_MODEL_URL = "/models/wide-body-shuttle.glb"
const LOGO_URL = "/images/pallet-shuttle-logo-decal-white.png"

// Measured from the CAD model (source units): flat end faces sit at y = ±5.48, the body is 9.4 wide
// across x, and the flat red panel tops out near z = 0.64.
const END_FACE_Y = 5.485
const SHUTTLE_WIDTH = 9.4
const LOGO_WIDTH = SHUTTLE_WIDTH * 0.25
const LOGO_CENTER_Z = 0.4
const PLUG_WIDTH = 8.8
const PLUG_LENGTH = 10.6
const PLUG_THICKNESS = 0.06
const PLUG_Z = 0.5

function createLogoDecals(texture: THREE.Texture) {
  const aspect = (texture.image as { width: number; height: number }).width / (texture.image as { width: number; height: number }).height
  const geometry = new THREE.PlaneGeometry(LOGO_WIDTH, LOGO_WIDTH / aspect)
  const material = new THREE.MeshPhysicalMaterial({
    map: texture,
    transparent: true,
    alphaTest: 0.02,
    roughness: 0.38,
    metalness: 0,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  })

  // Basis vectors keep the logo upright and readable when viewed from outside each end face.
  const faces = [
    { y: END_FACE_Y, right: new THREE.Vector3(-1, 0, 0), normal: new THREE.Vector3(0, 1, 0) },
    { y: -END_FACE_Y, right: new THREE.Vector3(1, 0, 0), normal: new THREE.Vector3(0, -1, 0) },
  ]
  const up = new THREE.Vector3(0, 0, 1)

  return faces.map(({ y, right, normal }) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = `Logo_${y > 0 ? "front" : "rear"}`
    mesh.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, normal))
    mesh.position.set(0, y, LOGO_CENTER_Z)
    mesh.renderOrder = 2
    return mesh
  })
}

// The CAD tires are smooth cylinders, so rotating them is invisible. This adds lug markings in object space
// (angle around the wheel axis) so the whole wheel visibly turns with its pivot.
function createTireMaterial(axis: "x" | "y") {
  const radial = axis === "y" ? "vec2(vTirePos.x, vTirePos.z)" : "vec2(vTirePos.y, vTirePos.z)"
  const axial = axis === "y" ? "vTireNormal.y" : "vTireNormal.x"
  const material = new THREE.MeshPhysicalMaterial({
    name: `polyurethane-tread-${axis}`,
    color: new THREE.Color("#050506"),
    metalness: 0,
    roughness: 0.9,
    sheen: 0.08,
    sheenRoughness: 0.9,
    sheenColor: new THREE.Color("#1a1b1e"),
  })
  material.customProgramCacheKey = () => `tire-tread-${axis}`
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vTirePos;\nvarying vec3 vTireNormal;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvTirePos = position;\nvTireNormal = normal;")
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vTirePos;\nvarying vec3 vTireNormal;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float tireAngle = atan(${radial}.x, ${radial}.y) / 6.2831853;
        float tireCell = abs(fract(tireAngle * 14.0) - 0.5) * 2.0;
        float tireLug = smoothstep(0.4, 0.6, tireCell);
        float tireTread = 1.0 - smoothstep(0.4, 0.7, abs(${axial}));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.06, 0.062, 0.07), tireLug * tireTread);`,
      )
  }
  return material
}

// Hubs are perfectly round, so their spin is invisible too. Dark wedges on the flat hub faces make the hub
// visibly turn together with the tire.
function createHubMaterial(axis: "x" | "y") {
  const radial = axis === "y" ? "vec2(vHubPos.x, vHubPos.z)" : "vec2(vHubPos.y, vHubPos.z)"
  const axial = axis === "y" ? "vHubNormal.y" : "vHubNormal.x"
  const material = new THREE.MeshPhysicalMaterial({
    name: `brushed-steel-hub-${axis}`,
    color: new THREE.Color("#c4cad3"),
    metalness: 0.9,
    roughness: 0.32,
    clearcoat: 0.25,
    clearcoatRoughness: 0.4,
    envMapIntensity: 1.1,
  })
  material.customProgramCacheKey = () => `hub-wedges-${axis}`
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vHubPos;\nvarying vec3 vHubNormal;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvHubPos = position;\nvHubNormal = normal;")
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vHubPos;\nvarying vec3 vHubNormal;")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float hubAngle = atan(${radial}.x, ${radial}.y) / 6.2831853;
        float hubCell = abs(fract(hubAngle * 5.0) - 0.5) * 2.0;
        float hubWedge = smoothstep(0.55, 0.65, hubCell);
        float hubFace = smoothstep(0.6, 0.85, abs(${axial}));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.18, hubWedge * hubFace);`,
      )
  }
  return material
}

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
      color: new THREE.Color("#050506"),
      metalness: 0,
      roughness: 0.9,
      sheen: 0.08,
      sheenRoughness: 0.9,
      sheenColor: new THREE.Color("#1a1b1e"),
    }),
    red: new THREE.MeshPhysicalMaterial({
      name: "safety-red-powdercoat",
      color: new THREE.Color("#a50f17"),
      metalness: 0.15,
      roughness: 0.42,
  clearcoat: 0.3,
  clearcoatRoughness: 0.3,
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
      name: "arrow-cutout",
      color: new THREE.Color("#f4f5f7"),
      metalness: 0,
      roughness: 0.35,
      clearcoat: 0.4,
    }),
    "230": new THREE.MeshPhysicalMaterial({
      name: "red-plastic-button",
      color: new THREE.Color("#c4161c"),
      metalness: 0,
      roughness: 0.45,
      clearcoat: 0.2,
    }),
  } as Record<string, THREE.Material>
}

export function ShuttleModel({ playing, mode, speed, length = 4, orbitRadius = 1.6 }: ShuttleModelProps) {
  const { scene } = useGLTF(SHUTTLE_MODEL_URL)
  const logoTexture = useTexture(LOGO_URL, (tex) => {
    const texture = tex as THREE.Texture
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 16
  })
  const yawGroup = useRef<THREE.Group>(null)
  const yaw = useRef(0)

  const { model, wheels, scale, lift } = useMemo(() => {
    const root = scene.clone(true)
    const materials = createMaterials()
    const tireMaterials = { x: createTireMaterial("x"), y: createTireMaterial("y") }
    const hubMaterials = { x: createHubMaterial("x"), y: createHubMaterial("y") }
    root.updateMatrixWorld(true)

    const found: Wheel[] = []
    const wheelNodes: { node: THREE.Object3D; axis: "x" | "y" }[] = []
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (mesh.isMesh) {
        const sourceName = (mesh.material as THREE.Material).name
        const wheelParent = /^Wheel_([XY])_\d+$/.exec(mesh.parent?.name ?? "")
        const wheelAxis = wheelParent ? (wheelParent[1] === "X" ? "x" : "y") : null
        if (wheelAxis && sourceName === "250") mesh.material = tireMaterials[wheelAxis]
        else if (wheelAxis && sourceName === "203,210,239") mesh.material = hubMaterials[wheelAxis]
        else mesh.material = materials[sourceName] ?? materials["203,210,239"]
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

    // Added after measuring so the decals never affect the normalized size or centering.
    for (const decal of createLogoDecals(logoTexture)) root.add(decal)

    // Solid red plate just under the top surface so the cutouts in the CAD top panel no longer show through.
    const plug = new THREE.Mesh(
      new THREE.BoxGeometry(PLUG_WIDTH, PLUG_LENGTH, PLUG_THICKNESS),
      materials.red,
    )
    plug.name = "Top_plug"
    plug.position.set(0, 0, PLUG_Z)
    root.add(plug)

    const s = length / Math.max(extent.x, extent.y)
    return { model: root, wheels: found, scale: s, lift: (extent.z / 2) * s }
  }, [scene, length, logoTexture])

  useLayoutEffect(() => {
    yaw.current = 0
  }, [mode])

  useFrame((_, rawDelta) => {
    const group = yawGroup.current
    if (!group || !playing) return
    const delta = Math.min(rawDelta, 1 / 20)

    const yawRate = (mode === "spin" ? 0.36 : 0.26) * speed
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
useTexture.preload(LOGO_URL)
