import { HTMLMotionProps } from 'framer-motion';

declare module 'framer-motion-3d' {
  export interface Motion3DProps {
    animate?: any;
    transition?: any;
    initial?: any;
  }
}