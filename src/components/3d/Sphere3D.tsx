import { Sphere } from '@react-three/drei';

interface Sphere3DProps {
  position: [number, number, number];
}

export const Sphere3D = ({ position }: Sphere3DProps) => {
  return (
    <Sphere args={[0.1, 16, 16]} position={position}>
      <meshStandardMaterial
        color="#ffffff"
        emissive="#000000"
        metalness={0.9}
        roughness={0.1}
      />
    </Sphere>
  );
};