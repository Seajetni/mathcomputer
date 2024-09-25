import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import { AnimationMixer } from "three"; // Ensure you import AnimationMixer from three
import * as THREE from "three"; // Import THREE

export const Teacher = () => {
    const { scene, animations } = useGLTF('/models/2.glb');
    const mixer = useRef();

    // Initialize the mixer with the animations from the model
    useEffect(() => {
        if (animations.length > 0) {
            mixer.current = new AnimationMixer(scene);
            animations.forEach((clip) => {
                mixer.current.clipAction(clip).play();
            });
        }
    }, [animations, scene]);

    // Use useFrame to update the mixer
    useFrame((state, delta) => {
        mixer.current?.update(delta);
    });

    // Add a simple jump trigger
    const handleJump = () => {
        if (mixer.current) {
            const jumpClip = animations.find((clip) => clip.name === 'Jump'); // Replace 'Jump' with the actual name of your jump animation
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
