"use client";

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface PageTransitionProps {
  isTransitioning: boolean;
  onComplete?: () => void;
}

export default function PageTransition({ isTransitioning, onComplete }: PageTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTransitioning) return;

    const overlay = overlayRef.current;
    const curtain = curtainRef.current;
    const text = textRef.current;

    if (!overlay || !curtain || !text) return;

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete?.();
      }
    });

    // Entry animation
    tl.set(overlay, { display: 'flex' })
      .fromTo(curtain, 
        { scaleY: 0 },
        { scaleY: 1, duration: 0.8, ease: "power4.inOut", transformOrigin: "bottom" }
      )
      .fromTo(text,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.3"
      )
      .to(text,
        { y: -50, opacity: 0, duration: 0.5, ease: "power2.in" },
        "+=0.5"
      )
      .to(curtain,
        { scaleY: 0, duration: 0.8, ease: "power4.inOut", transformOrigin: "top" },
        "-=0.2"
      )
      .set(overlay, { display: 'none' });

  }, [isTransitioning, onComplete]);

  if (!isTransitioning) return null;

  return (
    <div 
      ref={overlayRef}
      className="fixed inset-0 z-50 hidden items-center justify-center pointer-events-none"
    >
      {/* Main curtain */}
      <div 
        ref={curtainRef}
        className="absolute inset-0 bg-black"
        style={{ transform: 'scaleY(0)' }}
      />

      {/* Transition text */}
      <div ref={textRef} className="relative z-10 text-center">
        <div className="text-white text-xl font-light tracking-wider">
          Loading Experience
        </div>
      </div>

      {/* Animated elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-px h-full bg-gradient-to-b from-transparent via-white/20 to-transparent"
            style={{
              left: `${20 + i * 15}%`,
              animationDelay: `${i * 0.1}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}