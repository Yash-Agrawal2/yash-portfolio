"use client";

import { Sphere } from "@react-three/drei";

export default function Earth() {
  return (
    <Sphere args={[1.5, 64, 64]}>
      <meshStandardMaterial
        color="#2563eb"
        wireframe
      />
    </Sphere>
  );
}