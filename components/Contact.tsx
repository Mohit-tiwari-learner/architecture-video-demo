"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      const leftCol = formRef.current?.parentElement?.querySelector(".left-col");
      const rightCol = formRef.current?.parentElement?.querySelector(".right-col");
      
      [leftCol, rightCol].forEach((col, i) => {
        gsap.from(col, {
          y: 60,
          opacity: 0,
          duration: 1,
          delay: i * 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: col,
            start: "top 85%",
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section
      ref={sectionRef}
      className="py-32 px-6 md:px-20 bg-black text-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <span className="text-xs tracking-[0.3em] text-gray-500 uppercase block mb-4">
            Get In Touch
          </span>
          <h2 className="text-5xl md:text-8xl font-light leading-[1]">
            Let's Create
            <br />
            Together
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Left Column - Contact Info */}
          <div className="left-col">
            <div className="mb-12">
              <h3 className="text-2xl font-light mb-6">Studio</h3>
              <p className="text-gray-400 leading-relaxed">
                123 Architecture Lane
                <br />
                Suite 400
                <br />
                New York, NY 10001
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-light mb-6">Contact</h3>
              <p className="text-gray-400 leading-relaxed">
                <a
                  href="mailto:studio@architecture.com"
                  className="hover:text-white transition-colors"
                >
                  studio@architecture.com
                </a>
                <br />
                <a
                  href="tel:+12125551234"
                  className="hover:text-white transition-colors"
                >
                  +1 (212) 555-1234
                </a>
              </p>
            </div>

            <div className="mb-12">
              <h3 className="text-2xl font-light mb-6">Follow</h3>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors text-sm tracking-wider"
                >
                  INSTAGRAM
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors text-sm tracking-wider"
                >
                  LINKEDIN
                </a>
                <a
                  href="#"
                  className="text-gray-500 hover:text-white transition-colors text-sm tracking-wider"
                >
                  PINTEREST
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="right-col">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-3">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-3">
                    Project Type
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors"
                  >
                    <option value="" className="bg-black">
                      Select Project Type
                    </option>
                    <option value="residential" className="bg-black">
                      Residential
                    </option>
                    <option value="commercial" className="bg-black">
                      Commercial
                    </option>
                    <option value="interior" className="bg-black">
                      Interior
                    </option>
                    <option value="renovation" className="bg-black">
                      Renovation
                    </option>
                    <option value="other" className="bg-black">
                      Other
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs tracking-[0.2em] text-gray-500 uppercase block mb-3">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:border-white outline-none transition-colors resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="group relative inline-flex items-center gap-3 px-10 py-5 overflow-hidden border border-white/20 hover:border-white/60 transition-colors duration-300"
              >
                <span className="text-sm tracking-[0.2em] uppercase">
                  Send Message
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
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2024 Architecture Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
