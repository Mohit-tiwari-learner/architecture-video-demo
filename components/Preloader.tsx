"use client";

import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Timeline for preloader animation
    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
        // Fade out preloader after a short delay
        gsap.to(".preloader", {
          opacity: 0,
          duration: 0.8,
          ease: "power2.inOut",
          onComplete: () => setIsVisible(false),
        });
      },
    });

    // Animate loading text
    tl.to(".preloader-text", {
      y: 0,
      opacity: 1,
      duration: 0.6,
      ease: "power3.out",
    })
    .to(".preloader-bar", {
      scaleX: 1,
      duration: 1.5,
      ease: "power2.inOut",
    }, "-=0.3")
    .to(".preloader-text", {
      y: -20,
      opacity: 0,
      duration: 0.4,
      ease: "power3.in",
    }, "-=0.2");

    // Simulate loading time (replace with actual asset loading)
    const loadingTime = setTimeout(() => {
      tl.play();
    }, 1500);

    return () => clearTimeout(loadingTime);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[10000] bg-black flex items-center justify-center">
      <div className="preloader flex flex-col items-center gap-8">
        {/* Logo/Brand */}
        <h1 className="preloader-text text-4xl md:text-6xl font-light text-white tracking-[0.2em] transform translate-y-10 opacity-0">
          ARCH.
        </h1>
        
        {/* Loading bar */}
        <div className="w-48 h-px bg-white/20 overflow-hidden">
          <div 
            className="preloader-bar h-full bg-white origin-left scale-x-0" 
          />
        </div>
        
        {/* Loading percentage */}
        <span className="preloader-text text-xs text-white/40 tracking-[0.3em] transform translate-y-10 opacity-0">
          LOADING
        </span>
      </div>
    </div>
  );
}
