'use client';

import { useEffect, useRef } from 'react';

export default function Visuals() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
      }
    };

    const draw = () => {
      // Handle 0-size canvas to avoid errors
      if (canvas.width === 0 || canvas.height === 0) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1;
      ctx.beginPath();
      
      // Draw 3 sine waves
      for (let line = 0; line < 3; line++) {
        let yOffset = (h / 2) + (line * 10 - 10);
        
        for (let x = 0; x < w; x += 5) {
          let y = yOffset + Math.sin((x * 0.02) + (time * 0.05) + line) * 15;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      
      ctx.stroke();
      time += 1;
      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    resize(); // Initial sizing
    draw();   // Start loop

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    // Tailwind: Hidden on mobile, visible on lg screens. Fixed height.
    <div className="hidden lg:block relative mt-6 h-[120px] w-full ui-card overflow-hidden">
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
