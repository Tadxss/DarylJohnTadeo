import { motion as Motion, useReducedMotion } from 'motion/react';

export default function Reveal({ children, className }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </Motion.div>
  );
}
