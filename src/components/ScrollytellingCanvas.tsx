'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTransform, useMotionValueEvent, MotionValue } from 'framer-motion';

interface ScrollytellingCanvasProps {
  frameCount: number;
  progress: MotionValue<number>;
  frameMapProgress: number[];
  frameMapValues: number[];
}

export default function ScrollytellingCanvas({ 
  frameCount, 
  progress, 
  frameMapProgress, 
  frameMapValues 
}: ScrollytellingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Map scroll progress (0-1) to frame index
  const frameIndex = useTransform(progress, frameMapProgress, frameMapValues);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      // Format: 42_AOV_Cryptomatte_00000.webp to 42_AOV_Cryptomatte_00090.webp
      const paddedIndex = i.toString().padStart(5, '0');
      const imagePath = `/assets/sequence/42_AOV_Cryptomatte_${paddedIndex}.webp`;
      img.src = imagePath;
      
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [frameCount]);

  // Draw frame on canvas
  const renderFrame = (index: number) => {
    if (!images[index] || !canvasRef.current || !loaded) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = images[index];
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const containerRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth, drawHeight, offsetX, offsetY;

    // Cover the entire canvas height/width continuously
    if (containerRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = img.height * (drawWidth / img.width);
      offsetX = 0;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawHeight = canvas.height;
      drawWidth = img.width * (drawHeight / img.height);
      offsetX = (canvas.width - drawWidth) / 2;
      offsetY = 0;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useMotionValueEvent(frameIndex, 'change', (latest) => {
    if (loaded && canvasRef.current) {
      requestAnimationFrame(() => renderFrame(Math.floor(latest)));
    }
  });

  useEffect(() => {
    if (!loaded || !canvasRef.current) return;

    const canvas = canvasRef.current;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.parentElement?.getBoundingClientRect();
      
      if (rect) {
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        
        canvas.style.width = `${rect.width}px`;
        canvas.style.height = `${rect.height}px`;

        const ctx = canvas.getContext('2d');
        if (ctx) ctx.scale(dpr, dpr);
        
        renderFrame(Math.floor(frameIndex.get()));
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    return () => window.removeEventListener('resize', resizeCanvas);
  }, [loaded]);

  return (
    <div className="fixed top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden z-0 bg-[#050505]">
      {!loaded && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#050505] text-white font-mono text-sm tracking-widest drop-shadow-lg">
          LOADING ASSETS...
        </div>
      )}
      
      {/* Glow behind the canvas for visual punch */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[60%] h-[60%] max-w-2xl bg-accent/20 blur-[100px] rounded-full"></div>
      </div>

      <canvas 
        ref={canvasRef} 
        className="relative z-10 w-full h-full object-cover mix-blend-lighten opacity-95"
      />
      {/* Dark gradient overlay to make text more visible and pop */}
      <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/80 via-transparent to-black/80 pointer-events-none"></div>
    </div>
  );
}
