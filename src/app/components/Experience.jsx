"use client";
import {
  CameraControls,
  Environment,
  Gltf,
  Html,
  OrbitControls,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Teacher } from "./Teacher";
import { degToRad } from "three/src/math/MathUtils";
import { Answer } from "./Answer";
import { Choice } from "./Choice";

export const Experience = () => {
  return (
    <>
      
      <Canvas
        camera={{
          position: [0, 0, 0.0000000001],
        }}
      >
        <Environment preset="sunset" />
        <CameraManager />
        <ambientLight intensity={0.8} color="pink" />
        <Html position={[0.3, 0.4, -3]} transform distanceFactor={0.45}>
          <Answer />
        </Html>
        <mesh position={[-1, -1.5, -3]} rotation-y={degToRad(20)} scale={1.2}>
          <Teacher />
        </mesh>

        <Gltf
          src="/models/classroom_default.glb"
          position={[0.2, -1.5, -0.5]}
        />
      </Canvas>
    </>
  );
};

const CameraManager = () => {
  return (
    <CameraControls
      minZoom={1}
      maxZoom={3}
      polarRotateSpeed={-0.3}
      azimuthRotateSpeed={-0.3}
      mouseButtons={{
        left: 1,
        wheel: 16,
      }}
      touches={{
        one: 32,
        two: 512,
      }}
    />
  );
};
