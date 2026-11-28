import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useVisibilityPause } from '../../utils/webgl';

function DottedGlobeMesh({ paused }) {
  const groupRef = useRef();

  const points = useMemo(() => {
    const pts = [];
    const count = 650;
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.55;
      pts.push(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
    }
    return new Float32Array(pts);
  }, []);

  useEffect(() => {
    return () => {
      groupRef.current?.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
    };
  }, []);

  useFrame(({ clock }) => {
    if (paused || !groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.22;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.7} />
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={points.length / 3} array={points} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#138808" />
      </points>
      <mesh rotation={[0.4, 0.2, 0]}>
        <torusGeometry args={[1.72, 0.018, 12, 80]} />
        <meshBasicMaterial color="#FF9933" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[-0.6, 0.9, 0.4]}>
        <torusGeometry args={[1.82, 0.015, 12, 80]} />
        <meshBasicMaterial color="#0B1F3A" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

export default function LanguageGlobe3D() {
  const containerRef = useRef(null);
  const active = useVisibilityPause(containerRef);

  return (
    <div ref={containerRef} style={{ width: '100%', height: 280 }} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.4], fov: 45 }}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true }}
      >
        <DottedGlobeMesh paused={!active} />
      </Canvas>
    </div>
  );
}
