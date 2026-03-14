"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Villa Horizon",
    category: "Residential",
    location: "Beverly Hills, CA",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    year: "2024",
  },
  {
    id: 2,
    title: "The Glass House",
    category: "Modern Living",
    location: "Aspen, CO",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    year: "2023",
  },
  {
    id: 3,
    title: "Urban Loft",
    category: "Interior",
    location: "New York, NY",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    year: "2023",
  },
  {
    id: 4,
    title: "Coastal Retreat",
    category: "Villa",
    location: "Malibu, CA",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    year: "2024",
  },
  {
    id: 5,
    title: "Mountain Sanctuary",
    category: "Residential",
    location: "Jackson Hole, WY",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    year: "2022",
  },
  {
    id: 6,
    title: "Desert Oasis",
    category: "Contemporary",
    location: "Scottsdale, AZ",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    year: "2024",
  },
];

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.children || [], {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
        },
      });

      const cards = sectionRef.current?.querySelectorAll(".project-card");
      cards?.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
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
        {/* Header */}
        <div ref={headerRef} className="mb-20">
          <span className="text-xs tracking-[0.3em] text-gray-500 uppercase block mb-4">
            Selected Works
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-5xl md:text-7xl font-light leading-[1.1]">
              Featured
              <br />
              Projects
            </h2>
            <p className="text-gray-400 max-w-md">
              A curated collection of our most distinguished architectural
              works, each telling a unique story of design excellence.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`project-card group cursor-pointer ${
                index === 0 || index === 3 ? "md:col-span-2" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div
                className={`relative overflow-hidden ${
                  index === 0 || index === 3 ? "aspect-[2/1]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Hover Overlay Content */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="text-white text-sm tracking-[0.2em] uppercase border border-white/50 px-6 py-3">
                    View Project
                  </span>
                </div>

                {/* Project Number */}
                <div className="absolute top-6 left-6">
                  <span className="text-xs text-white/60">
                    {String(project.id).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="mt-6 flex items-start justify-between">
                <div>
                  <h3 className="text-2xl md:text-3xl font-light mb-2 group-hover:text-gray-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {project.category} — {project.location}
                  </p>
                </div>
                <span className="text-gray-600 text-sm">{project.year}</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-20 text-center">
          <button className="group relative inline-flex items-center gap-3 px-8 py-4 overflow-hidden border border-white/20 hover:border-white/60 transition-colors duration-300">
            <span className="text-sm tracking-[0.2em] uppercase">
              View All Projects
            </span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
