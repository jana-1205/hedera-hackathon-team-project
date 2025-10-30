'use client';
import { useEffect } from 'react';

export default function ElegantHover() {
  useEffect(() => {
    const buttons = document.querySelectorAll('button');
    const cards = document.querySelectorAll('.card');
    
    buttons.forEach(button => {
      button.style.transition = 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-2px)';
        button.style.boxShadow = '0 8px 25px rgba(100, 200, 255, 0.3)';
      });
      
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0px)';
        button.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
      });
    });
    
    cards.forEach(card => {
      card.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px) scale(1.02)';
        card.style.boxShadow = '0 15px 35px rgba(100, 200, 255, 0.15)';
      });
      
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0px) scale(1)';
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
      });
    });
  }, []);
  
  return null;
}