import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const Button = ({ children, variant = 'primary', className = '' }: ButtonProps) => {
  const baseStyles = "px-6 py-2 rounded-full font-medium flex items-center justify-center";
  const variantStyles = {
    primary: "bg-white text-black",
    secondary: "bg-black text-white border border-white",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};