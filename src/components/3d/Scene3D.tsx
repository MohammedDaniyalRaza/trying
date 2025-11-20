import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface SphereProps {
  position: [number, number, number];
}

const AnimatedSphere = ({ position }: SphereProps) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.5;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.1, 16, 16]} position={position}>
      <meshStandardMaterial
        color="#ffffff"
        emissive="#000000"
        metalness={0.9}
        roughness={0.1}
      />
    </Sphere>
  );
};

export const Scene3D = () => {
  const spherePositions = Array.from({ length: 50 }, () => [
    Math.random() * 10 - 5,
    Math.random() * 10 - 5,
    Math.random() * 10 - 5,
  ] as [number, number, number]);

  return (
    <group>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      {spherePositions.map((position, i) => (
        <AnimatedSphere key={i} position={position} />
      ))}
    </group>
  );
};