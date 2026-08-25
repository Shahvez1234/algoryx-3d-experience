import { Float, useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function Robot() {
  const { scene } = useGLTF("/models/Robot.glb");
  const robotRef = useRef();

  useFrame((state) => {
    if (!robotRef.current) return;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    const targetY = mouseX * 0.45;
    const targetX = -mouseY * 0.2;

    robotRef.current.rotation.y +=
      (targetY - robotRef.current.rotation.y) * 0.06;

    robotRef.current.rotation.x +=
      (targetX - robotRef.current.rotation.x) * 0.06;
  });

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.08}
      floatIntensity={0.15}
    >
      <primitive
        ref={robotRef}
        object={scene}
        scale={1.8}
        position={[0, -0.8, 0]}
      />
    </Float>
  );
}

useGLTF.preload("/models/Robot.glb");