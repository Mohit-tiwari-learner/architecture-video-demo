"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Villa Horizon",
    location: "Beverly Hills, CA",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: 2,
    title: "The Glass House",
    location: "Aspen, CO",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 3,
    title: "Urban Loft",
    location: "New York, NY",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 4,
    title: "Coastal Retreat",
    location: "Malibu, CA",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    id: 5,
    title: "Mountain Sanctuary",
    location: "Jackson Hole, WY",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
  },
];

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Calculate total scroll distance
      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const viewportWidth = window.innerWidth;
        return -(trackWidth - viewportWidth);
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          snap: 1 / (projects.length - 1),
        },
      });

      // Animate project cards as they come into view
      const cards = track.querySelectorAll(".gallery-card");
      cards.forEach((card, i) => {
        gsap.from(card, {
          opacity: 0.3,
          scale: 0.8,
          duration: 0.5,
          scrollTrigger: {
            trigger: card,
            containerAnimation: tween,
            start: "left center",
            end: "right center",
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden bg-black"
    >
      {/* Section Header - Fixed on left */}
      <div className="absolute top-20 left-6 md:left-20 z-10">
        <span className="text-xs tracking-[0.3em] text-gray-500 uppercase block mb-4">
          Our Work
        </span>
        <h2 className="text-4xl md:text-6xl font-light text-white">
          Selected
          <br />
          Projects
        </h2>
      </div>

      {/* Progress indicator */}
      <div className="absolute bottom-8 left-6 md:left-20 right-6 md:right-20 z-10">
        <div className="flex justify-between text-xs text-gray-500 tracking-widest uppercase">
          <span>Scroll</span>
          <span>→</span>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={trackRef}
        className="flex h-full items-center gap-8 md:gap-16 pl-[40vw] pr-[20vw]"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="gallery-card flex-shrink-0 w-[80vw] md:w-[50vw] relative"
          >
            {/* Image */}
            <div className="aspect-[4/3] overflow-hidden mb-6">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>

            {/* Project Info */}
            <div className="flex items-baseline justify-between">
              <div>
                <h3 className="text-2xl md:text-4xl font-light text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-500">{project.location}</p>
              </div>
              <span className="text-xs text-gray-600">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
