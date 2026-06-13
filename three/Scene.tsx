"use client";

import { Canvas } from "@react-three/fiber";
import Earth from "./Earth";

export default function Scene() {
  return (
    <Canvas>
      <ambientLight intensity={2} />
      <Earth />
    </Canvas>
  );
}