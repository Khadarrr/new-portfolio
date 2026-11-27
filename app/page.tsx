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
    <main className="w-screen h-[100dvh] overflow-hidden bg-[#0f0f0f]">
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
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl, scene }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFShadowMap;
          scene.background = new THREE.Color("#f5f1e8");
        }}
      >
        <color attach="background" args={["#f5f1e8"]} />
        <fogExp2 attach="fog" args={["#e8e2d4", 0.015]} />

        <Suspense fallback={null}>
          <Scene playerName="Khadar Hashi" />
          <Effects />
        </Suspense>

        <AdaptiveDpr pixelated={false} />
      </Canvas>
    </main>
  );
}