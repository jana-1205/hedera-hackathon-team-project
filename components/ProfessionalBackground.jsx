'use client';

import { useEffect, useState } from 'react';

export default function ElectricNetworkBackground() {
  const [dots, setDots] = useState([]);

  useEffect(() => {
    // Generate random values only on the client side
    const generatedDots = [...Array(35)].map(() => {
      const duration = 3 + Math.random() * 2; // 3-5 seconds
      const delay = Math.random() * 2;
      
      return {
        top: `${5 + Math.random() * 90}%`,
        left: `${2 + Math.random() * 96}%`,
        duration,
        delay
      };
    });
    
    setDots(generatedDots);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden bg-black">
      <style jsx global>{`
        @keyframes pulseAndMove {
          0% { 
            opacity: 0.1;
            box-shadow: 0 0 2px rgba(59, 130, 246, 0.3);
            transform: translate(0, 0);
          }
          25% { 
            opacity: 0.9;
            box-shadow: 0 0 8px rgba(59, 130, 246, 0.9), 0 0 16px rgba(59, 130, 246, 0.6);
            transform: translate(4px, 3px);
          }
          50% { 
            opacity: 0.4;
            box-shadow: 0 0 4px rgba(59, 130, 246, 0.6);
            transform: translate(-3px, 6px);
          }
          75% { 
            opacity: 0.8;
            box-shadow: 0 0 7px rgba(59, 130, 246, 0.8), 0 0 14px rgba(59, 130, 246, 0.5);
            transform: translate(-5px, -2px);
          }
          100% { 
            opacity: 0.1;
            box-shadow: 0 0 2px rgba(59, 130, 246, 0.3);
            transform: translate(0, 0);
          }
        }
      `}</style>

      {/* Dots with faster pulse and more movement */}
      <div className="absolute inset-0">
        {dots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              top: dot.top,
              left: dot.left,
              animation: `pulseAndMove ${dot.duration}s ease-in-out ${dot.delay}s infinite`
            }}
          />
        ))}
      </div>
    </div>
  );
}