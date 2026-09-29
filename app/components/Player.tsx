"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import { keys, useKeyboard } from "../hooks/useKeyboard";
import { useMuseumStore } from "../stores/useMuseumStore";

const SPEED = 4.2;
const RUN_MULT = 1.7;
const EYE_HEIGHT = 1.7;
const SCULPTURE_RADIUS = 2.0;

export function Player({ bounds = 9.2 }: { bounds?: number }) {
  const { camera } = useThree();
  const velocity = useRef(new THREE.Vector3());
  const bobT = useRef(0);

  const locked = useMuseumStore((s) => s.locked);
  const paused = useMuseumStore((s) => s.paused);

  useKeyboard();

  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, 7);
  }, [camera]);

  useFrame((_, delta) => {
    if (!locked || paused) return;

    const forward = new THREE.Vector3();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();

    const right = new THREE.Vector3()
      .crossVectors(forward, new THREE.Vector3(0, 1, 0))
      .normalize();

    const dir = new THREE.Vector3();
    if (keys["KeyW"] || keys["ArrowUp"]) dir.add(forward);
    if (keys["KeyS"] || keys["ArrowDown"]) dir.sub(forward);
    if (keys["KeyD"] || keys["ArrowRight"]) dir.add(right);
    if (keys["KeyA"] || keys["ArrowLeft"]) dir.sub(right);

    const running = keys["ShiftLeft"] || keys["ShiftRight"];
    const speed = SPEED * (running ? RUN_MULT : 1);

    if (dir.lengthSq() > 0) {
      dir.normalize().multiplyScalar(speed * delta);
      velocity.current.lerp(dir, 0.25);
      bobT.current += delta * (running ? 16 : 11);
    } else {
      velocity.current.lerp(new THREE.Vector3(0, 0, 0), 0.2);
    }

    camera.position.x += velocity.current.x;
    camera.position.z += velocity.current.z;

    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -bounds, bounds);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -bounds, bounds);

    const dist = Math.hypot(camera.position.x, camera.position.z);
    if (dist < SCULPTURE_RADIUS) {
      const angle = Math.atan2(camera.position.z, camera.position.x);
      camera.position.x = Math.cos(angle) * SCULPTURE_RADIUS;
      camera.position.z = Math.sin(angle) * SCULPTURE_RADIUS;
    }

    const moving = velocity.current.length() > 0.02;
    const bobAmount = moving ? 0.035 : 0;
    camera.position.y = EYE_HEIGHT + Math.sin(bobT.current) * bobAmount;
  });

  return (
    <PointerLockControls
      makeDefault
      minPolarAngle={Math.PI / 2.4}
      maxPolarAngle={Math.PI / 1.85}
    />
  );
}