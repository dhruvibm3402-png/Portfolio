"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sphere, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from 'three';

const BrainHologram = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef}>
                <torusKnotGeometry args={[1, 0.3, 128, 64]} />
                <MeshDistortMaterial
                    color="#8b5cf6"
                    emissive="#3b82f6"
                    emissiveIntensity={0.5}
                    wireframe
                    distort={0.4}
                    speed={2}
                />
            </mesh>
        </Float>
    );
};

export default function ThreeScene() {
    return (
        <div className="absolute top-0 right-0 w-full md:w-1/2 h-full -z-10 opacity-70">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                <ambientLight intensity={0.2} />
                <directionalLight position={[10, 10, 5]} intensity={1} />
                <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
                <BrainHologram />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
