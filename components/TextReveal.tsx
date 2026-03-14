"use client";

import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}

export function WordReveal({ children, className = "", delay = 0, duration = 0.8 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split text into words
    const words = container.textContent?.split(" ") || [];
    container.innerHTML = words
      .map((word) => `<span class="word inline-block overflow-hidden mr-[0.25em]"><span class="word-inner inline-block transform translate-y-full">${word}</span></span>`)
      .join("");

    const ctx = gsap.context(() => {
      gsap.to(container.querySelectorAll(".word-inner"), {
        y: 0,
        duration: duration,
        ease: "power3.out",
        stagger: 0.05,
        delay: delay,
      });
    }, container);

    return () => ctx.revert();
  }, [delay, duration]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function LineReveal({ children, className = "", delay = 0, duration = 1 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split text into lines (by <br> or newlines)
    const html = container.innerHTML;
    container.innerHTML = html
      .split("\n")
      .map((line) => `<span class="line block overflow-hidden"><span class="line-inner block transform translate-y-full">${line || "&nbsp;"}</span></span>`)
      .join("");

    const ctx = gsap.context(() => {
      gsap.to(container.querySelectorAll(".line-inner"), {
        y: 0,
        duration: duration,
        ease: "power3.out",
        stagger: 0.15,
        delay: delay,
      });
    }, container);

    return () => ctx.revert();
  }, [delay, duration]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function CharReveal({ children, className = "", delay = 0, duration = 0.05 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Split text into characters
    const text = container.textContent || "";
    container.innerHTML = text
      .split("")
      .map((char) => `<span class="char inline-block overflow-hidden"><span class="char-inner inline-block transform translate-y-full">${char === " " ? "&nbsp;" : char}</span></span>`)
      .join("");

    const ctx = gsap.context(() => {
      gsap.to(container.querySelectorAll(".char-inner"), {
        y: 0,
        duration: duration,
        ease: "power3.out",
        stagger: 0.02,
        delay: delay,
      });
    }, container);

    return () => ctx.revert();
  }, [delay, duration]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}

export function ClipReveal({ children, className = "", delay = 0, duration = 1.2 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        container,
        { clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: duration,
          ease: "power3.inOut",
          delay: delay,
        }
      );
    }, container);

    return () => ctx.revert();
  }, [delay, duration]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
