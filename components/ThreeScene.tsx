"use client";

import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Environment, PerspectiveCamera, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

// 3D Building Component
function ArchitectureModel() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle rotation based on scroll
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group>
      {/* Main building structure */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <boxGeometry args={[2, 4, 2]} />
        <meshStandardMaterial 
          color="#1a1a1a" 
          metalness={0.8} 
          roughness={0.2}
        />
      </mesh>
      
      {/* Glass panels */}
      <mesh position={[0, 0, 1.01]}>
        <planeGeometry args={[1.8, 3.8]} />
        <meshPhysicalMaterial 
          color="#87CEEB"
          transparent
          opacity={0.3}
          transmission={0.9}
          roughness={0}
        />
      </mesh>

      {/* Ground plane */}
      <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>
    </group>
  );
}

// Camera Controller
function CameraController() {
  const { camera } = useThree();
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Camera animation based on scroll
    ScrollTrigger.create({
      trigger: '.three-scene-container',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        
        // Camera position animation
        camera.position.x = Math.sin(progress * Math.PI * 2) * 5;
        camera.position.y = 2 + progress * 3;
        camera.position.z = 5 - progress * 2;
        
        camera.lookAt(0, 0, 0);
      }
    });
  }, [camera]);

  return null;
}

export default function ThreeScene() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="three-scene-container w-full h-screen relative">
      <Canvas
        camera={{ position: [5, 2, 5], fov: 75 }}
        className="w-full h-full"
        onCreated={() => setIsLoaded(true)}
      >
        <CameraController />
        
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        {/* Environment */}
        <Environment preset="city" />
        
        {/* 3D Model */}
        <ArchitectureModel />
        
        {/* Controls */}
        <OrbitControls 
          enablePan={false}
          enableZoom={false}
          enableRotate={true}
          autoRotate={false}
        />
      </Canvas>

      {/* Loading overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <div className="text-white text-sm tracking-wider">
            Loading 3D Experience...
          </div>
        </div>
      )}
    </div>
  );
}