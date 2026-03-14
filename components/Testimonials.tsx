"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote:
      "Working with this studio was an extraordinary experience. They transformed our vision into a living space that exceeds every expectation. The attention to detail and creative vision is unmatched.",
    author: "Sarah Mitchell",
    role: "Homeowner",
    company: "Villa Horizon",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
  },
  {
    id: 2,
    quote:
      "The team's ability to blend aesthetics with functionality is remarkable. Our new office space has completely transformed how our team works and collaborates.",
    author: "Michael Chen",
    role: "CEO",
    company: "TechVentures Inc.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
  },
  {
    id: 3,
    quote:
      "From concept to completion, the process was seamless. The final result is a home that truly reflects our family's lifestyle and values.",
    author: "Emily Rodriguez",
    role: "Private Client",
    company: "Coastal Retreat",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
  },
];

const clients = [
  "Aman Resorts",
  "Four Seasons",
  "Biltmore",
  "Ritz-Carlton",
  "Mandarin Oriental",
  "St. Regis",
];

export default function Testimonials() {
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

      const testimonials = sectionRef.current?.querySelectorAll(
        ".testimonial-card"
      );
      testimonials?.forEach((card, i) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.15,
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
        <div ref={headerRef} className="mb-20 text-center">
          <span className="text-xs tracking-[0.3em] text-gray-500 uppercase block mb-4">
            Client Stories
          </span>
          <h2 className="text-5xl md:text-7xl font-light leading-[1.1]">
            Testimonials
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="testimonial-card p-8 border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              {/* Quote Icon */}
              <svg
                className="w-8 h-8 text-white/20 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              {/* Quote */}
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover grayscale"
                />
                <div>
                  <p className="font-medium">{testimonial.author}</p>
                  <p className="text-sm text-gray-500">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos */}
        <div className="border-t border-white/10 pt-16">
          <p className="text-center text-xs tracking-[0.3em] text-gray-500 uppercase mb-10">
            Trusted By
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
            {clients.map((client, index) => (
              <span
                key={index}
                className="text-xl md:text-2xl text-gray-600 font-light hover:text-white transition-colors duration-300 cursor-default"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
