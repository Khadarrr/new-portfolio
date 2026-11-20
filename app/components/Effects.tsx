"use client";

import { EffectComposer, Vignette } from "@react-three/postprocessing";

export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Vignette offset={0.32} darkness={0.28} eskil={false} />
    </EffectComposer>
  );
}