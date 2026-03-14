"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: "Architectural Design",
    description:
      "Comprehensive design services from concept to completion, creating spaces that inspire and endure.",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    features: [
      "Concept Development",
      "Schematic Design",
      "Design Development",
      "Construction Documents",
    ],
  },
  {
    id: 2,
    title: "Interior Design",
    description:
      "Thoughtful interior spaces that harmonize aesthetics with functionality, tailored to your lifestyle.",
    icon: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
    features: [
      "Space Planning",
      "Material Selection",
      "Furniture Design",
      "Lighting Design",
    ],
  },
  {
    id: 3,
    title: "3D Visualization",
    description:
      "Photorealistic renders and virtual experiences that bring your project to life before groundbreaking.",
    icon: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    features: [
      "Photo-realistic Renderings",
      "Virtual Walkthroughs",
      "Animation & Flythroughs",
      "Interactive Presentations",
    ],
  },
  {
    id: 4,
    title: "Renovation",
    description:
      "Transforming existing spaces with innovative design solutions that honor the past while embracing the future.",
    icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z",
    features: [
      "Adaptive Reuse",
      "Historic Restoration",
      "Space Reconfiguration",
      "Energy Upgrades",
    ],
  },
  {
    id: 5,
    title: "Planning",
    description:
      "Strategic planning services ensuring regulatory compliance and optimal land use for your project.",
    icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    features: [
      "Feasibility Studies",
      "Zoning Analysis",
      "Permit Acquisition",
      "Project Programming",
    ],
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current?.children || [], {
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: headerRef.current,
          start: "top 80%",
        },
      });

      const cards = sectionRef.current?.querySelectorAll(".service-card");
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
            What We Do
          </span>
          <h2 className="text-5xl md:text-7xl font-light leading-[1.1]">
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-card group p-8 border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              {/* Icon */}
              <div className="mb-6">
                <svg
                  className="w-10 h-10 text-gray-500 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d={service.icon}
                  />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-light mb-4 group-hover:text-gray-300 transition-colors">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-gray-600 flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-white/30 rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
