"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";
import { Scene } from "../app/components/Scene";
import { Effects } from "../app/components/Effects";
import { HUD } from "../app/components/HUD";
import { LoadingScreen } from "../app/components/LoadingScreen";
import { Crosshair } from "../app/components/Crosshair";
import { InteractionPrompt } from "../app/components/InteractionPrompt";
import { ArtworkModal } from "../app/components/ArtworkModal";
import { PauseMenu } from "../app/components/PauseMenu";
import { MobileControls } from "../app/components/MobileControls";
import { AdaptiveDpr } from "@react-three/drei";

export default function Home() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-black">
      <LoadingScreen />
      <HUD />
      <Crosshair />
      <InteractionPrompt />
      <PauseMenu />
      <ArtworkModal />
      <MobileControls />

      <Canvas
        camera={{ position: [0, 1.7, 7], fov: 72, near: 0.1, far: 60 }}
        shadows
        dpr={[1, 1.25]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.35,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl, scene }) => {
          gl.shadowMap.enabled = true;
          scene.background = new THREE.Color("#2a1e3a");
        }}
      >
        <color attach="background" args={["#2a1e3a"]} />
        <fogExp2 attach="fog" args={["#2a1e3a", 0.02]} />

        <Suspense fallback={null}>
          <Scene playerName="Khadar Hashi" />
          <Effects />
        </Suspense>

        <AdaptiveDpr pixelated />
      </Canvas>
    </main>
  );
}