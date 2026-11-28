import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useVisibilityPause } from '../../utils/webgl';

function ShieldMesh({ paused }) {
  const ref = useRef();

  useEffect(() => {
    return () => {
      ref.current?.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
    };
  }, []);

  useFrame(({ clock }) => {
    if (paused || !ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(t * 0.8) * 0.35;
    ref.current.position.y = Math.sin(t * 1.4) * 0.1;
  });

  return (
    <group ref={ref}>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 4]} intensity={1.2} color="#FF9933" />
      <mesh>
        <octahedronGeometry args={[1.25, 0]} />
        <meshStandardMaterial color="#0B1F3A" emissive="#138808" emissiveIntensity={0.35} metalness={0.5} roughness={0.25} />
      </mesh>
      <mesh scale={1.16}>
        <octahedronGeometry args={[1.25, 0]} />
        <meshBasicMaterial color="#138808" wireframe transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

export default function TrustShield3D() {
  const containerRef = useRef(null);
  const active = useVisibilityPause(containerRef);

  return (
    <div ref={containerRef} style={{ width: '100%', height: 240 }} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 3.8], fov: 45 }}
        frameloop={active ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true }}
      >
        <ShieldMesh paused={!active} />
      </Canvas>
    </div>
  );
}
