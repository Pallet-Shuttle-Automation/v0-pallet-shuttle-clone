"use client"

import { Suspense, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { Environment, Lightformer } from "@react-three/drei"
import * as THREE from "three"
import { ShuttleModel } from "./shuttle-model"

type ShuttleHeroCanvasProps = {
  playing: boolean
  onReady: () => void
}

function ReadySignal({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    onReady()
  }, [onReady])
  return null
}

export default function ShuttleHeroCanvas({ playing, onReady }: ShuttleHeroCanvasProps) {
  return (
    <Canvas
      dpr={[2, 2]}
      frameloop={playing ? "always" : "demand"}
      camera={{ position: [0, 1.3, 11.1], fov: 22, near: 6, far: 18 }}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.15 }}
      onCreated={({ camera }) => camera.lookAt(0, 0.2, 0)}
      aria-hidden="true"
    >
      <hemisphereLight args={["#dfe7f2", "#1a1d22", 0.5]} />
      <directionalLight position={[5, 9, 4]} intensity={2.2} />
      <Suspense fallback={null}>
        <ShuttleModel playing={playing} mode="spin" speed={1} />
        <Environment resolution={512} frames={1}>
          <color attach="background" args={["#14181f"]} />
          <Lightformer form="rect" intensity={4} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 4, 1]} />
          <Lightformer form="rect" intensity={2.6} position={[-6, 2, 3]} rotation={[0, Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={2.6} position={[6, 2, -3]} rotation={[0, -Math.PI / 2.5, 0]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={1.4} position={[0, 1, 8]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={1.4} position={[0, 1, -8]} scale={[12, 2, 1]} />
          <Lightformer form="rect" intensity={6} position={[-3, 4, 5]} rotation={[-Math.PI / 4, -0.4, 0]} scale={[1.2, 8, 1]} />
          <Lightformer form="rect" intensity={6} position={[3, 4, -5]} rotation={[-Math.PI / 4, Math.PI - 0.4, 0]} scale={[1.2, 8, 1]} />
        </Environment>
        <ReadySignal onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
