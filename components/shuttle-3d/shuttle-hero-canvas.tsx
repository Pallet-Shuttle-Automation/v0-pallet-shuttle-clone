"use client"

import { Suspense, useEffect, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import { ShuttleModel } from "./shuttle-model"

type ShuttleHeroCanvasProps = {
  playing: boolean
  onReady: () => void
  // Multiplies the camera distance; >1 pulls back so the model fits a smaller frame.
  fit?: number
  // When false the camera stays at its rest position and the shuttle just rotates.
  intro?: boolean
  // Raise and lower the black lift blocks while the shuttle rotates.
  liftBlocks?: boolean
  // Center the shuttle in the frame instead of resting it on the ground plane.
  centered?: boolean
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

const CAMERA_REST = new THREE.Vector3(0, 3.0, 10.6)
const INTRO_START_DISTANCE = 2.8
const INTRO_SECONDS = 2.4

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

function IntroZoom({ enabled, fit, onDone }: { enabled: boolean; fit: number; onDone: () => void }) {
  const elapsed = useRef(0)
  const finished = useRef(false)

  useFrame(({ camera }, rawDelta) => {
    if (finished.current) return
    if (!enabled) {
      finished.current = true
      onDone()
      return
    }
    // Clamp so the first-frame shader compile hitch doesn't eat the animation.
    elapsed.current += Math.min(rawDelta, 1 / 30)
    const t = Math.min(elapsed.current / INTRO_SECONDS, 1)
    const distance = THREE.MathUtils.lerp(INTRO_START_DISTANCE, 1, easeOutCubic(t))
    camera.position.copy(CAMERA_REST).multiplyScalar(distance * fit)
    camera.lookAt(0, 0.1, 0)
    if (t >= 1) {
      finished.current = true
      onDone()
    }
  })
  return null
}

export default function ShuttleHeroCanvas({ playing, onReady, fit = 1, intro = true, liftBlocks = false, centered = false }: ShuttleHeroCanvasProps) {
  const [introDone, setIntroDone] = useState(!intro)
  const startDistance = intro ? INTRO_START_DISTANCE : 1

  return (
    <Canvas
      dpr={[2, 2]}
      frameloop={playing ? "always" : "demand"}
      camera={{ position: CAMERA_REST.clone().multiplyScalar(startDistance * fit).toArray(), fov: 22, near: 4, far: 60 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.1, 0)}
      aria-hidden="true"
    >
      <hemisphereLight args={["#dfe7f2", "#1a1d22", 0.5]} />
      <directionalLight position={[5, 9, 4]} intensity={2.2} />
      <Suspense fallback={null}>
        <ShuttleModel playing={playing && introDone} mode="spin" speed={1} liftBlocks={liftBlocks} centered={centered} />
        {intro && <IntroZoom enabled={playing} fit={fit} onDone={() => setIntroDone(true)} />}
        <Environment resolution={512} frames={1}>
          <color attach="background" args={["#14181f"]} />
          <Lightformer form="rect" intensity={1.2} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={1.3} position={[-6, 2, 3]} rotation={[0, Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={1.3} position={[6, 2, -3]} rotation={[0, -Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={0.3} position={[0, 1, 8]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={0.3} position={[0, 1, -8]} scale={[12, 2, 1]} />
        </Environment>
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
