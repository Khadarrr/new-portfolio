"use client";

import { EffectComposer, Vignette } from "@react-three/postprocessing";

export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Vignette offset={0.4} darkness={0.35} eskil={false} />
    </EffectComposer>
  );
}