import { HTMLMotionProps } from 'framer-motion';

declare module 'framer-motion-3d' {
  import { Object3DProps } from '@react-three/fiber';
  
  export interface Motion3DProps extends Object3DProps {
    animate?: any;
    transition?: any;
    initial?: any;
  }
  
  export const motion: {
    group: React.ForwardRefExoticComponent<Motion3DProps>;
    mesh: React.ForwardRefExoticComponent<Motion3DProps>;
  };
}