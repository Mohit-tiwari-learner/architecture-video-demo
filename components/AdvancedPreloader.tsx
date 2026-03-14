"use client";

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function AdvancedPreloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState('Initializing');

  const loadingTexts = [
    'Initializing',
    'Loading Architecture',
    'Rendering Dreams',
    'Crafting Experience',
    'Almost Ready'
  ];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 15;
        const clampedProgress = Math.min(newProgress, 100);
        
        // Update text based on progress
        const textIndex = Math.floor((clampedProgress / 100) * (loadingTexts.length - 1));
        setCurrentText(loadingTexts[textIndex]);
        
        if (clampedProgress >= 100) {
          clearInterval(progressInterval);
          setTimeout(handleComplete, 500);
        }
        
        return clampedProgress;
      });
    }, 200);

    const handleComplete = () => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        }
      });

      // Exit animation
      tl.to(progressRef.current, {
        scaleX: 1,
        duration: 0.5,
        ease: "power2.inOut"
      })
      .to(textRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in"
      }, "-=0.3")
      .to(logoRef.current, {
        scale: 1.2,
        opacity: 0,
        duration: 0.5,
        ease: "power2.in"
      }, "-=0.2")
      .to(container, {
        y: "-100%",
        duration: 1,
        ease: "power4.inOut"
      }, "-=0.3");
    };

    // Entry animation
    gsap.fromTo(logoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, ease: "power3.out" }
    );

    gsap.fromTo(textRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, delay: 0.3, ease: "power2.out" }
    );

    return () => {
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  // Update progress bar
  useEffect(() => {
    gsap.to(progressRef.current, {
      scaleX: progress / 100,
      duration: 0.3,
      ease: "power2.out"
    });
  }, [progress]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center"
    >
      {/* Logo/Brand */}
      <div ref={logoRef} className="mb-16">
        <div className="w-16 h-16 border border-white/30 flex items-center justify-center">
          <div className="w-8 h-8 bg-white"></div>
        </div>
      </div>

      {/* Loading Text */}
      <div ref={textRef} className="text-center mb-12">
        <h2 className="text-white text-2xl font-light tracking-wider mb-2">
          {currentText}
        </h2>
        <p className="text-white/40 text-sm tracking-[0.3em] uppercase">
          {Math.round(progress)}%
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-px bg-white/10 relative overflow-hidden">
        <div 
          ref={progressRef}
          className="absolute left-0 top-0 h-full bg-white origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-px bg-white/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}