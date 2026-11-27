"use client";

/* eslint-disable react-hooks/immutability */
import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import { keys, useKeyboard } from "../hooks/useKeyboard";
import { useTouchDevice } from "../hooks/useTouchDevice";
import { useMuseumStore } from "../stores/useMuseumStore";

const SPEED = 4.2;
const RUN_MULT = 1.7;
const EYE_HEIGHT = 1.7;
const SCULPTURE_RADIUS = 2.0;
const UP = new THREE.Vector3(0, 1, 0);

export function Player({ bounds = 9.2 }: { bounds?: number }) {
  const { camera, gl } = useThree();
  const isTouchDevice = useTouchDevice();
  const velocity = useRef(new THREE.Vector3());
  const forward = useRef(new THREE.Vector3());
  const right = useRef(new THREE.Vector3());
  const direction = useRef(new THREE.Vector3());
  const bobT = useRef(0);

  const paused = useMuseumStore((s) => s.paused);
  const selected = useMuseumStore((s) => s.selected);
  const hasEntered = useMuseumStore((s) => s.hasEntered);

  useKeyboard();

  useEffect(() => {
    camera.position.set(0, EYE_HEIGHT, 7);
  }, [camera]);

  useEffect(() => {
    const canvas = gl.domElement;
    let previousTouch: { id: number; x: number; y: number } | null = null;

    const onTouchStart = (event: TouchEvent) => {
      const state = useMuseumStore.getState();
      if (!isTouchDevice || !state.hasEntered || state.paused || state.selected) return;
      const touch = event.changedTouches[0];
      if (touch) previousTouch = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!previousTouch) return;
      const touch = Array.from(event.touches).find(
        (item) => item.identifier === previousTouch?.id
      );
      if (!touch) return;

      const deltaX = touch.clientX - previousTouch.x;
      const deltaY = touch.clientY - previousTouch.y;
      previousTouch = { id: touch.identifier, x: touch.clientX, y: touch.clientY };
      camera.rotation.order = "YXZ";
      camera.rotation.y -= deltaX * 0.004;
      camera.rotation.x = THREE.MathUtils.clamp(
        camera.rotation.x - deltaY * 0.004,
        -0.72,
        0.72
      );
      event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (
        previousTouch &&
        Array.from(event.changedTouches).some(
          (touch) => touch.identifier === previousTouch?.id
        )
      ) {
        previousTouch = null;
      }
    };

    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);
    canvas.addEventListener("touchcancel", onTouchEnd);
    return () => {
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("touchcancel", onTouchEnd);
      previousTouch = null;
    };
  }, [camera, gl, isTouchDevice]);

  useFrame((_, delta) => {
    if (!hasEntered || paused || selected) {
      velocity.current.set(0, 0, 0);
      return;
    }

    const frameDelta = Math.min(delta, 0.05);

    const forwardDirection = forward.current;
    camera.getWorldDirection(forwardDirection);
    forwardDirection.y = 0;
    forwardDirection.normalize();

    const rightDirection = right.current
      .crossVectors(forwardDirection, UP)
      .normalize();

    const dir = direction.current.set(0, 0, 0);
    if (keys["KeyW"] || keys["ArrowUp"]) dir.add(forwardDirection);
    if (keys["KeyS"] || keys["ArrowDown"]) dir.sub(forwardDirection);
    if (keys["KeyD"] || keys["ArrowRight"]) dir.add(rightDirection);
    if (keys["KeyA"] || keys["ArrowLeft"]) dir.sub(rightDirection);

    const running = keys["ShiftLeft"] || keys["ShiftRight"];
    const speed = SPEED * (running ? RUN_MULT : 1);

    if (dir.lengthSq() > 0) {
      dir.normalize().multiplyScalar(speed * frameDelta);
      velocity.current.lerp(dir, 1 - Math.exp(-12 * frameDelta));
      bobT.current += frameDelta * (running ? 16 : 11);
    } else {
      velocity.current.multiplyScalar(Math.exp(-10 * frameDelta));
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
    <>
      {!isTouchDevice ? (
        <PointerLockControls
          makeDefault
          minPolarAngle={Math.PI / 2.4}
          maxPolarAngle={Math.PI / 1.85}
        />
      ) : null}
    </>
  );
}