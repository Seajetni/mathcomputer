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
      <div className=" z-10 md:justify-center fixed bottom-4 left-4 right-4 flex gap-3 flex-wrap justify-stretch  rounded-3xl">
       <div className="backdrop-blur-lg   bg-white/30 w-1/3 h-full  text-center   py-2 rounded-3xl">
       <p>ยังไม่เสร็จนะจารย์ ขก ทำต่อละ</p>
       <p>ใช้ scroll mouse ซูมไปวิธีเล่น เปิดเสียงไว้ก็ด้ายนะ😎</p>
       <p>เเนะนำเปิดใน 1980 x 1080 ดีสุด บ่ได้ทำ responsive</p>
       <p>หน้าดำเป็นที่ server ช้านะอิอิ vercel ของฟรี</p>
        
       </div>
       

      </div>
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
        <mesh position={[-1, -1.5, -3]} rotation-y={degToRad(45)} scale={1.2}>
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
