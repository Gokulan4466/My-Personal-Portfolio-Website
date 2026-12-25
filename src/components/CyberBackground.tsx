import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, active: false };
    const nodeCount = Math.min(34, Math.max(16, Math.floor((width * height) / 48000)));
    const nodes: NetworkNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: Math.random() * 1.1 + 0.9,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        if (pointer.active && !prefersReducedMotion) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < 150) {
            const pAlpha = (1 - pDist / 150) * 0.14;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 155) {
            const alpha = (1 - dist / 155) * 0.085;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(56, 189, 248, 0.28)' : 'rgba(59, 130, 246, 0.26)';
        ctx.fill();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(480px circle at ${e.clientX}px ${e.clientY}px, rgba(56, 189, 248, 0.055), rgba(59, 130, 246, 0.025) 45%, transparent 72%)`;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      drawFrame();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    if (prefersReducedMotion) {
      drawFrame();
    } else {
      const renderLoop = () => {
        drawFrame();
        animationFrameId = window.requestAnimationFrame(renderLoop);
      };
      renderLoop();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="soc-grid-bg absolute inset-0 opacity-80" />
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />
      <div
        className="absolute -top-56 left-1/4 h-[520px] w-[520px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.11) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/5 h-[440px] w-[440px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)' }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 45%, rgba(6, 11, 22, 0.72) 100%)',
        }}
      />
    </div>
  );
}
