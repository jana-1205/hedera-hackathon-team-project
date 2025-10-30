'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ImpactJourney() {
  const [activeStage, setActiveStage] = useState(null);
  
  const impactStages = [
    { 
      stage: 'Donation', 
      emoji: '💝', 
      color: '#4a8ce2',
      description: 'You make a donation that starts the change'
    },
    { 
      stage: 'Processing', 
      emoji: '⚡', 
      color: '#10b981',
      description: 'We verify and process your contribution'
    },
    { 
      stage: 'Delivery', 
      emoji: '🚚', 
      color: '#f59e0b', 
      description: 'Items reach those who need them most'
    },
    { 
      stage: 'Impact', 
      emoji: '✨', 
      color: '#ec4899',
      description: 'Real lives are transformed forever'
    }
  ];

  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'black',
      padding: '80px 20px'
    }}>
      <div style={{
        maxWidth: '700px',
        width: '100%',
        textAlign: 'center'
      }}>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            fontSize: '2.2rem',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '50px'
          }}
        >
          Your Impact Journey
        </motion.h2>
        
        {/* Impact Flow */}
        <div style={{
          position: 'relative',
          margin: '0 auto',
          maxWidth: '600px'
        }}>
          {/* Connection Line */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '60px',
            right: '60px',
            height: '5px',
            background: 'linear-gradient(90deg, #4a8ce2, #10b981, #f59e0b, #ec4899)',
            transform: 'translateY(-50%)',
            zIndex: 1,
            borderRadius: '2px'
          }} />
          
          {/* Stages */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            zIndex: 2
          }}>
            {impactStages.map((stage, index) => (
              <motion.div
                key={stage.stage}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  cursor: 'pointer'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ scale: 1.1 }}
                onHoverStart={() => setActiveStage(stage.stage)}
                onHoverEnd={() => setActiveStage(null)}
              >
                {/* Stage Circle */}
                <motion.div
                  style={{
                    width: '80px',
                    height: '80px',
                    background: stage.color,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '30px',
                    marginBottom: '12px',
                    boxShadow: `0 0 20px ${stage.color}60`,
                    border: '2px solid white'
                  }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    boxShadow: activeStage === stage.stage ? 
                      `0 0 30px ${stage.color}` : 
                      `0 0 20px ${stage.color}60`,
                    y: activeStage === stage.stage ? -5 : 0
                  }}
                >
                  {stage.emoji}
                </motion.div>
                
                {/* Stage Label */}
                <div style={{
                  fontSize: '14px',
                  fontWeight: '600',
                  color: 'white'
                }}>
                  {stage.stage}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Active Stage Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: activeStage ? 1 : 0 }}
          style={{
            marginTop: '40px',
            padding: '20px',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(15px)',
            borderRadius: '15px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            maxWidth: '350px',
            margin: '40px auto 0',
            color: 'white',
            minHeight: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          {activeStage ? (
            <p style={{ 
              margin: 0, 
              fontSize: '16px',
              lineHeight: '1.4'
            }}>
              {impactStages.find(s => s.stage === activeStage)?.description}
            </p>
          ) : (
            <p style={{ 
              margin: 0, 
              fontSize: '14px',
              opacity: 0.7
            }}>
              Hover over a stage to see how it works
            </p>
          )}
        </motion.div>

      </div>
    </div>
  );
}