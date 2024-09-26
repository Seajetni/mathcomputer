import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import { AnimationMixer } from "three"; 


export const Teacher = () => {
    const { scene, animations } = useGLTF('/models/teacher.glb');
    const mixer = useRef();

  
    useEffect(() => {
        if (animations.length > 0) {
            mixer.current = new AnimationMixer(scene);
            animations.forEach((clip) => {
                mixer.current.clipAction(clip).play();
            });
        }
    }, [animations, scene]);

 
    useFrame((state, delta) => {
        mixer.current?.update(delta);
    });


    const handleJump = () => {
        if (mixer.current) {
            const jumpClip = animations.find((clip) => clip.name === 'Jump'); 
            if (jumpClip) {
                mixer.current.clipAction(jumpClip).reset().play();
            }
        }
    };

    return (
        <group>
            <primitive object={scene} onClick={handleJump} />
        </group>
    );
};
