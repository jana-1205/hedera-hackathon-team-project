'use client';

import { useEffect, useRef, useState } from 'react';

export default function InteractiveElectricBackground() {
  const containerRef = useRef();
  const dotsRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [dotsReady, setDotsReady] = useState(false);

  useEffect(() => {
    // Create dots with GUARANTEED full coverage
    const dots = [];
    let id = 0;
    
    // Cover the entire screen in a grid pattern
    for (let top = 5; top <= 95; top += 15) { // 5%, 20%, 35%, 50%, 65%, 80%, 95%
      for (let left = 5; left <= 95; left += 15) { // 5%, 20%, 35%, 50%, 65%, 80%, 95%
        dots.push({
          id: id++,
          x: left + (Math.random() - 0.5) * 10, // Small random offset
          y: top + (Math.random() - 0.5) * 10,  // Small random offset
          el: null,
          currentX: 0,
          currentY: 0,
          pulseDuration: 1.5 + Math.random() * 1,
          pulseDelay: Math.random() * 1
        });
      }
    }

    dotsRef.current = dots;
    setDotsReady(true);

    // Mouse move handler
    const handleMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      updateDots();
    };

    // Update dots position
    const updateDots = () => {
      dotsRef.current.forEach((dot) => {
        if (!dot.el) return;

        const rect = dot.el.getBoundingClientRect();
        const dotX = rect.left + rect.width / 2;
        const dotY = rect.top + rect.height / 2;
        
        const dx = mouseRef.current.x - dotX;
        const dy = mouseRef.current.y - dotY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 150) {
          const force = (1 - distance / 150) * 20;
          const angle = Math.atan2(dy, dx);
          
          dot.currentX = -Math.cos(angle) * force;
          dot.currentY = -Math.sin(angle) * force;
        } else {
          dot.currentX = 0;
          dot.currentY = 0;
        }

        dot.el.style.transform = `translate(${dot.currentX}px, ${dot.currentY}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    // Continuous animation
    const animate = () => {
      updateDots();
      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-black"
    >
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { 
            opacity: 0.2;
            box-shadow: 0 0 3px rgba(59, 130, 246, 0.4);
          }
          50% { 
            opacity: 1;
            box-shadow: 0 0 10px rgba(59, 130, 246, 1), 0 0 20px rgba(59, 130, 246, 0.7);
          }
        }
        .interactive-dot {
          transition: transform 0.2s ease-out;
        }
      `}</style>

      <div className="absolute inset-0">
        {dotsReady && dotsRef.current.map((dot) => (
          <div
            key={dot.id}
            ref={el => {
              if (el && !dot.el) {
                dot.el = el;
              }
            }}
            className="interactive-dot absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              top: `${dot.y}%`,
              left: `${dot.x}%`,
              animation: `pulse ${dot.pulseDuration}s ease-in-out ${dot.pulseDelay}s infinite`
            }}
          />
        ))}
      </div>
    </div>
  );
}