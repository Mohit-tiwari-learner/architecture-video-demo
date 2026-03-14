"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FOLDERS = [
  { name: "frame1", count: 192, title: "We Don't Just Design", subtitle: "We Build Your Dreams." },
  { name: "frame2", count: 200, title: "Excellence in Form", subtitle: "Precision in Every Detail." },
  { name: "frame3", count: 192, title: "Cinematic Vision", subtitle: "Bringing Architecture to Life." },
];

const ScrollCanvasAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleTextRef = useRef<HTMLSpanElement>(null);
  const subtitleTextRef = useRef<HTMLSpanElement>(null);
  const titleContainerRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [activePhase, setActivePhase] = useState(0);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  // Generate all frame URLs across folders
  const framePaths = FOLDERS.flatMap(folder =>
    Array.from({ length: folder.count }, (_, i) => {
      const frameNum = (i + 1).toString().padStart(3, "0");
      return `/frames/${folder.name}/ezgif-frame-${frameNum}.jpg`;
    })
  );

  const totalFrames = framePaths.length;

  // Calculate cumulative frame ranges for phase transitions
  const phaseRanges = FOLDERS.reduce((acc, folder, i) => {
    const start = i === 0 ? 0 : acc[i - 1].end + 1;
    acc.push({ start, end: start + folder.count - 1 });
    return acc;
  }, [] as { start: number; end: number }[]);

  const scheduleRender = (frameIndex: number) => {
    frameIndexRef.current = frameIndex;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(frameIndexRef.current);
        rafRef.current = null;
      });
    }
  };

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let count = 0;

    const loadBatch = (start: number, end: number) => {
      for (let i = start; i < end; i++) {
        const img = new Image();
        img.src = framePaths[i];
        img.onload = () => {
          count++;
          setLoadedCount(count);
          if (i === 0) scheduleRender(0);
        };
        loadedImages[i] = img;
      }
    };

    // Prioritize loading first phase frames
    const firstPhaseCount = FOLDERS[0].count;
    loadBatch(0, firstPhaseCount);
    setTimeout(() => loadBatch(firstPhaseCount, totalFrames), 100);

    setImages(loadedImages);
    imagesRef.current = loadedImages;

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || !imgs[index] || !imgs[index].complete) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const img = imgs[index];
    const dpr = window.devicePixelRatio || 1;
    const canvasWidth = window.innerWidth;
    const canvasHeight = window.innerHeight;

    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${canvasHeight}px`;
    context.scale(dpr, dpr);

    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth, drawHeight, offsetX, offsetY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetX = 0;
      offsetY = (canvasHeight - drawHeight) / 2;
    } else {
      drawWidth = canvasHeight * imgRatio;
      drawHeight = canvasHeight;
      offsetX = (canvasWidth - drawWidth) / 2;
      offsetY = 0;
    }

    context.clearRect(0, 0, canvasWidth, canvasHeight);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useGSAP(() => {
    if (images.length === 0) return;

    const scrollObj = { frame: 0 };

    // Scrub through frames
    gsap.to(scrollObj, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
      onUpdate: () => {
        const currentFrame = Math.round(scrollObj.frame);
        scheduleRender(currentFrame);

        // Detect phase change
        const phaseIndex = phaseRanges.findIndex(r => currentFrame >= r.start && currentFrame <= r.end);
        if (phaseIndex !== -1 && phaseIndex !== activePhase) {
          setActivePhase(phaseIndex);
        }
      },
    });

    // Animate text reveals initially
    const titleLines = titleContainerRef.current?.querySelectorAll(".text-reveal-inner");
    if (titleLines) {
      gsap.to(titleLines, {
        y: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 10%",
          toggleActions: "play none none reverse",
        }
      });
    }

    // Parallax effect on text as we scroll
    gsap.to([titleContainerRef.current, subtextRef.current], {
      y: (i) => i === 0 ? -120 : -60,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      }
    });

  }, [images.length > 0, totalFrames, activePhase]);

  // Handle phase changes (text transitions)
  useEffect(() => {
    if (!titleTextRef.current || !subtitleTextRef.current) return;

    const phase = FOLDERS[activePhase];

    // Quick fade transition for text content
    gsap.to([titleTextRef.current, subtitleTextRef.current], {
      opacity: 0,
      y: 10,
      duration: 0.3,
      onComplete: () => {
        if (titleTextRef.current) titleTextRef.current.innerText = phase.title;
        if (subtitleTextRef.current) subtitleTextRef.current.innerText = phase.subtitle;
        gsap.to([titleTextRef.current, subtitleTextRef.current], {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out"
        });
      }
    });
  }, [activePhase]);

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (imagesRef.current.length > 0) scheduleRender(frameIndexRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[1200vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 pointer-events-none">
          <div className="absolute top-12 left-12 right-12 flex justify-between items-start">
            <div className="text-white text-[10px] tracking-[0.5em] uppercase opacity-30 font-sans">
              Vision — 26 / {FOLDERS[activePhase].name.toUpperCase()}
            </div>
            <div className="text-white text-[10px] tracking-[0.5em] uppercase opacity-30 font-sans">
              Archviz Specialist
            </div>
          </div>

          <div className="text-center">
            <h1 ref={titleContainerRef} className="text-white text-6xl md:text-[8rem] leading-[0.85] font-serif tracking-tight">
              <span className="text-reveal">
                <span ref={titleTextRef} className="text-reveal-inner whitespace-nowrap">
                  {FOLDERS[activePhase].title}
                </span>
              </span>
              <span className="text-reveal">
                <span ref={subtitleTextRef} className="text-reveal-inner italic pr-6">
                  {FOLDERS[activePhase].subtitle}
                </span>
              </span>
            </h1>
          </div>

          <div ref={subtextRef} className="absolute bottom-24 flex flex-col items-center gap-4">
            <p className="text-white/60 text-[10px] tracking-[0.4em] uppercase font-sans">
              Scroll to explore
            </p>
            <div className="w-px h-20 bg-gradient-to-b from-white/40 to-transparent"></div>
          </div>
        </div>

        {loadedCount < totalFrames && (
          <div className="absolute bottom-8 right-8 text-white/20 text-[9px] uppercase tracking-[0.3em] font-sans">
            Syncing Reality: {Math.round((loadedCount / totalFrames) * 100)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default ScrollCanvasAnimation;
;