'use client';
import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({ children, className = '' }) {
  const buttonRef = useRef();
  const magneticRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      const x = e.clientX - (left + width / 2);
      const y = e.clientY - (top + height / 2);
      
      magneticRef.current = { x, y };
      
      // Smooth interpolation
      requestAnimationFrame(() => {
        button.style.transform = `translate3d(${x * 0.2}px, ${y * 0.2}px, 0) scale3d(1.05, 1.05, 1)`;
      });
    };

    const handleMouseLeave = () => {
      magneticRef.current = { x: 0, y: 0 };
      button.style.transform = 'translate3d(0, 0, 0) scale3d(1, 1, 1)';
    };

    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <motion.button
      ref={buttonRef}
      className={`relative overflow-hidden group ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Animated background effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100"
        initial={false}
        transition={{ duration: 0.4 }}
      />
      
      {/* Ripple effect */}
      <motion.div
        className="absolute inset-0 bg-white/10 rounded-full scale-0 group-hover:scale-100"
        initial={false}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}