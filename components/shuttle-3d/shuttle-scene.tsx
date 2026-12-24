"use client"

import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshReflectorMaterial,
  OrbitControls,
} from "@react-three/drei"
import { Bloom, EffectComposer, N8AO, Vignette } from "@react-three/postprocessing"
import * as THREE from "three"
import { ShuttleModel, type MotionMode } from "./shuttle-model"

type ShuttleSceneProps = {
  playing: boolean
  mode: MotionMode
  speed: number
}

const STAGE_COLOR = "#14181f"

function StudioLighting() {
  return (
    <Environment resolution={512} frames={1}>
      <color attach="background" args={[STAGE_COLOR]} />
      <Lightformer form="rect" intensity={4} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 4, 1]} />
      <Lightformer form="rect" intensity={2.2} position={[-6, 2, 3]} rotation={[0, Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
      <Lightformer form="rect" intensity={2.2} position={[6, 2, -3]} rotation={[0, -Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
      <Lightformer form="ring" color="#ffb37a" intensity={1.2} position={[0, 3, -8]} scale={4} />
      <Lightformer form="rect" intensity={1} position={[0, 1, 8]} scale={[12, 1, 1]} />
    </Environment>
  )
}

function WarehouseFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[60, 96]} />
      <MeshReflectorMaterial
        resolution={1024}
        blur={[400, 120]}
        mixBlur={1}
        mixStrength={1.4}
        mixContrast={1}
        roughness={0.85}
        depthScale={1.1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.3}
        color="#2a2f37"
        metalness={0.35}
        mirror={0.35}
      />
    </mesh>
  )
}

export function ShuttleScene({ playing, mode, speed }: ShuttleSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [6.2, 3.4, 6.8], fov: 34, near: 0.1, far: 100 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
    >
      <color attach="background" args={[STAGE_COLOR]} />
      <fog attach="fog" args={[STAGE_COLOR, 10, 24]} />

      <hemisphereLight args={["#dfe7f2", "#1a1d22", 0.35]} />
      <directionalLight
        castShadow
        position={[5, 9, 4]}
        intensity={2.2}
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0002}
        shadow-normalBias={0.02}
      >
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.5, 30]} />
      </directionalLight>

      <Suspense fallback={null}>
        <ShuttleModel playing={playing} mode={mode} speed={speed} />
        <ContactShadows position={[0, 0.005, 0]} opacity={0.75} scale={16} blur={2.2} far={2} resolution={1024} />
        <WarehouseFloor />
        <StudioLighting />
        <EffectComposer multisampling={4}>
          <N8AO aoRadius={0.6} intensity={2.2} distanceFalloff={0.6} />
          <Bloom luminanceThreshold={1} mipmapBlur intensity={0.6} />
          <Vignette offset={0.25} darkness={0.55} />
        </EffectComposer>
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={4}
        maxDistance={16}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2.15}
        target={[0, 0.3, 0]}
      />
    </Canvas>
  )
}
