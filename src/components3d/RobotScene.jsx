import React from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stage,
  ContactShadows,
  Html,
  useProgress,
} from "@react-three/drei";

import Robot from "./Robot";

function Loader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div
        style={{
          color: "#a8ff00",
          fontFamily: "Inter, sans-serif",
          fontSize: "10px",
          letterSpacing: "3px",
          whiteSpace: "nowrap",
        }}
      >
        LOADING MODEL {Math.round(progress)}%
      </div>
    </Html>
  );
}

export default function RobotScene() {
  return (
    <Canvas
      camera={{
        position: [0, 0.5, 7],
        fov: 50,
        near: 0.1,
        far: 100,
      }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{
        width: "100%",
        height: "100%",
        display: "block",
      }}
    >
      <React.Suspense fallback={<Loader />}>
        <Stage
          environment="city"
          intensity={1.3}
          adjustCamera={false}
        >
          <Robot />
        </Stage>

        <ContactShadows
          position={[0, -1.7, 0]}
          opacity={0.3}
          scale={5}
          blur={2.5}
          far={4}
        />
      </React.Suspense>

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableRotate={false}
        autoRotate
        autoRotateSpeed={0.45}
      />
    </Canvas>
  );
}