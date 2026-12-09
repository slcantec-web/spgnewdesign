import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** horizontal slide from left/right instead of up */
  from?: 'up' | 'left' | 'right';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  from = 'up',
}) => {
  const reduce = useReducedMotion();
  const offset =
    from === 'left' ? { x: -28, y: 0 } : from === 'right' ? { x: 28, y: 0 } : { x: 0, y: 28 };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};
