import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useVisibilityPause } from '../../utils/webgl';

function VoiceOrbMesh({ amplitudeRef, paused }) {
  const meshRef = useRef();
  const ringRef = useRef();
  const particlesRef = useRef();

  const particlePositions = useMemo(() => {
    const count = 160;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.9 + Math.random() * 0.9;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useEffect(() => {
    return () => {
      meshRef.current?.geometry?.dispose();
      meshRef.current?.material?.dispose();
      ringRef.current?.geometry?.dispose();
      ringRef.current?.material?.dispose();
      particlesRef.current?.geometry?.dispose();
      particlesRef.current?.material?.dispose();
    };
  }, []);

  useFrame(({ clock }) => {
    if (paused) return;
    const t = clock.getElapsedTime();
    const amp = amplitudeRef?.current || 0;
    const pulse = 1 + Math.sin(t * 2.2) * 0.04 + amp * 0.28;

    if (meshRef.current) {
      meshRef.current.scale.setScalar(pulse);
      meshRef.current.rotation.y = t * 0.25;
      meshRef.current.rotation.x = Math.sin(t * 0.4) * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.6) * 0.12;
      ringRef.current.scale.setScalar(1.05 + amp * 0.32);
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = -t * 0.08;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 5, 4]} intensity={1.4} color="#FF9933" />
      <pointLight position={[-4, -3, 3]} intensity={1.8} color="#138808" />

      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.25, 4]} />
        <meshStandardMaterial
          color="#138808"
          emissive="#0B5D1E"
          emissiveIntensity={0.65}
          roughness={0.22}
          metalness={0.55}
          wireframe={false}
        />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[1.68, 0.035, 16, 80]} />
        <meshBasicMaterial color="#FF9933" transparent opacity={0.85} />
      </mesh>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#FFFFFF" transparent opacity={0.75} />
      </points>
    </group>
  );
}

export default function HeroOrb3D({ amplitudeRef }) {
  const containerRef = useRef(null);
  const active = useVisibilityPause(containerRef);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', minHeight: 340 }} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.8], fov: 45 }}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <VoiceOrbMesh amplitudeRef={amplitudeRef} paused={!active} />
      </Canvas>
    </div>
  );
}
