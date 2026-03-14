"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutStudio() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      });

      // Text animation
      gsap.from(textRef.current, {
        y: 60,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });

      // Image parallax
      gsap.from(imageRef.current, {
        scale: 1.2,
        opacity: 0,
        duration: 1.5,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen py-32 px-6 md:px-20 bg-black text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text Content */}
          <div ref={textRef}>
            <span className="text-xs tracking-[0.3em] text-gray-500 uppercase mb-6 block">
              About Studio
            </span>
            <h2
              ref={titleRef}
              className="text-5xl md:text-7xl font-light leading-[1.1] mb-8"
            >
              Crafting Spaces
              <br />
              That Inspire
            </h2>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-8 max-w-lg">
              We believe architecture is more than structure—it's the art of
              shaping human experience. Our philosophy centers on creating
              spaces that harmonize form, function, and feeling.
            </p>
            <p className="text-gray-500 leading-relaxed mb-12 max-w-md">
              Founded on the principles of timeless design, we approach every
              project with meticulous attention to detail and a deep respect
              for context and environment.
            </p>
            <div className="flex gap-12">
              <div>
                <span className="text-4xl font-light">47+</span>
                <p className="text-gray-500 text-sm mt-2">Projects Completed</p>
              </div>
              <div>
                <span className="text-4xl font-light">12</span>
                <p className="text-gray-500 text-sm mt-2">Years Experience</p>
              </div>
              <div>
                <span className="text-4xl font-light">8</span>
                <p className="text-gray-500 text-sm mt-2">Awards Won</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80"
                alt="Architecture Studio"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-white/20" />
            <div className="absolute -top-6 -right-6 w-32 h-32 border border-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}
