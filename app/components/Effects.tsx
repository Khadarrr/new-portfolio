"use client";

import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";

export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={0.35}
        luminanceThreshold={0.75}
        luminanceSmoothing={0.4}
        mipmapBlur
      />
      <Vignette offset={0.35} darkness={0.55} eskil={false} />
    </EffectComposer>
  );
}