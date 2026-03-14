"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES_PER_FOLDER = [192, 200, 192];
const FRAME_BASE_URLS = [
  "/frames/frame1/ezgif-frame-",
  "/frames/frame2/ezgif-frame-",
  "/frames/frame3/ezgif-frame-",
];

const ScrollCanvasAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const frameRef = useRef(0);
  const rafRef = useRef<number>();

  const framePaths = FRAME_BASE_URLS.flatMap((baseUrl, folderIndex) => {
    return Array.from({ length: TOTAL_FRAMES_PER_FOLDER[folderIndex] }, (_, i) => {
      const frameNum = (i + 1).toString().padStart(3, "0");
      return `${baseUrl}${frameNum}.jpg`;
    });
  });

  const totalFrames = framePaths.length;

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
          if (i === 0) scheduleRender(0, loadedImages);
        };
        loadedImages[i] = img;
      }
    };

    loadBatch(0, 20);
    setTimeout(() => loadBatch(20, totalFrames), 100);
    setImages(loadedImages);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      loadedImages.forEach(img => {
        img.src = '';
      });
    };
  }, []);

  const scheduleRender = (frameIndex: number, imgs: HTMLImageElement[]) => {
    frameRef.current = frameIndex;
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        renderFrame(frameRef.current, imgs);
        rafRef.current = undefined;
      });
    }
  };

  const renderFrame = (index: number, imgs: HTMLImageElement[]) => {
    const canvas = canvasRef.current;
    if (!canvas || !imgs[index]) return;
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
    if (images.length < totalFrames) return;

    const scrollObj = { frame: 0 };

    gsap.to(scrollObj, {
      frame: totalFrames - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
      onUpdate: () => {
        scheduleRender(Math.round(scrollObj.frame), images);
      },
    });
  }, [images, totalFrames]);

  useEffect(() => {
    const handleResize = () => {
      if (images.length > 0) {
        scheduleRender(frameRef.current, images);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images]);

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute top-0 left-0 w-full h-full"
        />
        
        <div className="absolute inset-0 flex flex-col items-center justify-between p-12 pointer-events-none">
          <div className="w-full flex justify-between items-start">
             <div className="text-white text-xs tracking-[0.3em] uppercase opacity-50">
               Portfolio / 2026
             </div>
             <div className="text-white text-xs tracking-[0.3em] uppercase opacity-50">
               Scroll to Explore
             </div>
          </div>
          
          <div className="text-center mb-24">
            <h1 className="text-white text-5xl md:text-8xl font-light tracking-tighter mb-4">
              Architecture in Motion
            </h1>
            <p className="text-white/60 text-sm tracking-[0.2em] uppercase">
              Designed by Mohit Tiwari
            </p>
          </div>

          <div className="w-full flex justify-center pb-8">
             <div className="w-px h-12 bg-gradient-to-b from-white/50 to-transparent"></div>
          </div>
        </div>

        {loadedCount < totalFrames && (
          <div className="absolute bottom-4 right-8 text-white/30 text-[10px] uppercase tracking-widest">
            Loading: {Math.round((loadedCount / totalFrames) * 100)}%
          </div>
        )}
      </div>
    </div>
  );
};

export default ScrollCanvasAnimation;