import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Scene3D } from './3d/Scene3D';
import { Suspense } from 'react';

export const Hero3D = () => {
  return (
    <Canvas
      style={{ height: '100vh' }}
      camera={{ position: [0, 0, 10], fov: 50 }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene3D />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Suspense>
    </Canvas>
  );
};