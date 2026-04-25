import React from 'react';
import { motion } from 'framer-motion';
import { useMouseEffect } from '../../hooks/useMouseEffect';

const MouseEffect = () => {
  const { mousePosition } = useMouseEffect();

  return (
    <>
      <motion.div
        className="fixed w-32 h-32 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 opacity-20 blur-3xl pointer-events-none z-0"
        animate={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200,
          mass: 0.5
        }}
      />
      <motion.div
        className="fixed w-64 h-64 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 opacity-10 blur-3xl pointer-events-none z-0"
        animate={{
          x: mousePosition.x - 128,
          y: mousePosition.y - 128,
        }}
        transition={{
          type: "spring",
          damping: 40,
          stiffness: 150,
          mass: 0.8
        }}
      />
    </>
  );
};

export default MouseEffect;