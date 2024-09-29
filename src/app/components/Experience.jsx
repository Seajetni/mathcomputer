"use client";
import {
  CameraControls,
  Environment,
  Gltf,
  Html,
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Teacher } from "./Teacher";
import { degToRad } from "three/src/math/MathUtils";
import { Answer } from "./Answer";
import { Tea } from "./Tea";

export const Experience = () => {
  return (
    <>
      <div className=" z-10 md:justify-center fixed bottom-4 left-4 right-4 flex gap-3 flex-wrap justify-stretch  rounded-3xl">
       <div className="backdrop-blur-lg   bg-white/30 w-1/3 h-full  text-center   py-2 rounded-3xl">
       <p>วิธีเล่น ใช้ scroll mouse ซูมไป เเละ ใช้ mouse หันซ้ายขวามองงง เพื่อนผมม</p>
       <p>ถ้าตัวหนังสือไม่ตรงกระดาน Scale ของ Window ให้เป็น 100%</p>
       <p>เเนะนำเปิดใน 1980 x 1080 ดีสุด</p>
       <p>หน้าดำเป็นที่ server ช้านะอิอิ vercel ของฟรี😎</p>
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

        <mesh position={[2, -1.5, -2.5]} rotation-y={degToRad(-110)} scale={1.2}>
          <Teacher />
          
        </mesh>
        <mesh position={[-2,-1.4,-0.1]}  rotation-y={degToRad(180)} >
        <Html   position={[300,50,25]}>
          <div className=" w-48  text-center rounded-3xl backdrop-blur-lg   bg-white/30">
          <p >นาย ราเมนทร์ หงษ์ทอง</p>
          <p>รหัส 6714631029</p>
          </div>
        </Html>
          <Tea />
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
