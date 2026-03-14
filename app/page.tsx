"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import AboutStudio from "@/components/AboutStudio";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectShowcase from "@/components/ProjectShowcase";
import HorizontalGallery from "@/components/HorizontalGallery";
import DesignProcess from "@/components/DesignProcess";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

// Dynamically import heavy components to avoid SSR issues
import ScrollCanvasAnimation from "@/components/ScrollCanvasAnimation";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Hide loading after initial render
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Preloader */}
      <Preloader />
      
      {/* Custom Cursor */}
      <CustomCursor />
      
      {/* Smooth Scroll Wrapper */}
      <SmoothScroll>
        <main className="min-h-screen bg-black">
          {/* Consolidated Hero Scroll Animation */}
          <ScrollCanvasAnimation />
          
          {/* Horizontal Scroll Gallery - placed after the hero */}
          <HorizontalGallery />

          {/* Featured Projects */}
          <FeaturedProjects />
          
          {/* About Studio Section */}
          <AboutStudio />
          
          {/* Project Showcase / Case Study */}
          <ProjectShowcase />
          
          {/* Design Process Section */}
          <DesignProcess />
          
          {/* Services Section */}
          <Services />
          
          {/* Testimonials / Clients */}
          <Testimonials />
          
          {/* Contact Section */}
          <Contact />
        </main>
      </SmoothScroll>
    </>
  );
}
