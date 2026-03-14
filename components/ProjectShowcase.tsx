"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const showcaseImages = [
  {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    alt: "Exterior View",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    alt: "Interior Living Space",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80",
    alt: "Kitchen Design",
  },
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
    alt: "Bedroom Interior",
  },
];

export default function ProjectShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      });

      const images = sectionRef.current?.querySelectorAll(".showcase-image");
      images?.forEach((img, i) => {
        gsap.from(img, {
          y: 100,
          opacity: 0,
          duration: 1,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: img,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 md:px-20 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <span className="text-xs tracking-[0.3em] text-gray-500 uppercase block mb-4">
            Case Study
          </span>
          <h2
            ref={titleRef}
            className="text-5xl md:text-8xl font-light leading-[1]"
          >
            Villa Horizon
          </h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            A masterclass in contemporary living, Villa Horizon seamlessly
            blends indoor and outdoor spaces to create a sanctuary of
            modern luxury.
          </p>
        </div>

        {/* Showcase Images - Full Width */}
        <div className="space-y-24">
          {/* Main Hero Image */}
          <div className="showcase-image aspect-[21/9] overflow-hidden">
            <img
              src={showcaseImages[0].src}
              alt={showcaseImages[0].alt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Two Column Images */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="showcase-image aspect-[4/3] overflow-hidden">
              <img
                src={showcaseImages[1].src}
                alt={showcaseImages[1].alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="showcase-image aspect-[4/3] overflow-hidden">
              <img
                src={showcaseImages[2].src}
                alt={showcaseImages[2].alt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Full Width Image */}
          <div className="showcase-image aspect-[21/9] overflow-hidden">
            <img
              src={showcaseImages[3].src}
              alt={showcaseImages[3].alt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Project Details */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
          <div>
            <span className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-2">
              Client
            </span>
            <p className="text-xl">Private Residence</p>
          </div>
          <div>
            <span className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-2">
              Year
            </span>
            <p className="text-xl">2024</p>
          </div>
          <div>
            <span className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-2">
              Area
            </span>
            <p className="text-xl">8,500 sq ft</p>
          </div>
        </div>
      </div>
    </section>
  );
}
