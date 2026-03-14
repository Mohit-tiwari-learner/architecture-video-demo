"use client";

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

export default function ParallaxSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const midgroundRef = useRef<HTMLDivElement>(null);
  const foregroundRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    // Parallax layers with different speeds
    gsap.to(backgroundRef.current, {
      yPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(midgroundRef.current, {
      yPercent: -30,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.to(foregroundRef.current, {
      yPercent: -10,
      ease: "none",
      scrollTrigger: {
        trigger: container,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Text reveal animation
    gsap.fromTo(textRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 70%",
          toggleActions: "play none none reverse"
        }
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-screen overflow-hidden bg-black">
      {/* Background Layer - Slowest */}
      <div 
        ref={backgroundRef}
        className="absolute inset-0 w-full h-[120%] bg-gradient-to-b from-gray-900 via-gray-800 to-black"
      >
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/3 rounded-full blur-3xl"></div>
        </div>
      </div>

      {/* Midground Layer - Medium Speed */}
      <div 
        ref={midgroundRef}
        className="absolute inset-0 w-full h-[110%] flex items-center justify-center"
      >
        <div className="grid grid-cols-3 gap-8 opacity-10">
          {Array.from({ length: 9 }).map((_, i) => (
            <div 
              key={i}
              className="w-32 h-48 bg-white/10 rounded-lg"
              style={{ 
                transform: `translateY(${Math.sin(i) * 50}px) rotate(${Math.cos(i) * 5}deg)` 
              }}
            />
          ))}
        </div>
      </div>

      {/* Foreground Layer - Fastest */}
      <div 
        ref={foregroundRef}
        className="absolute inset-0 w-full h-[105%]"
      >
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/30 to-transparent"></div>
      </div>

      {/* Content Layer - Fixed */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div ref={textRef} className="text-center max-w-4xl px-8">
          <h2 className="text-white text-7xl font-light tracking-tight mb-8">
            Architecture
            <br />
            <span className="italic">in Motion</span>
          </h2>
          <p className="text-white/60 text-xl leading-relaxed">
            Every structure tells a story. Through innovative design and 
            meticulous attention to detail, we create spaces that inspire 
            and endure.
          </p>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-pulse"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + Math.sin(i) * 40}%`,
              animationDelay: `${i * 0.5}s`
            }}
          />
        ))}
      </div>
    </div>
  );
}