import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  energy: number;
}

interface RadarPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface SignalPacket {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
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
    const pulses: RadarPulse[] = [];

    const nodeCount = Math.min(54, Math.max(22, Math.floor((width * height) / 30000)));
    const nodes: NetworkNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      radius: Math.random() * 1.4 + 1.1,
      energy: 0,
    }));

    const packets: SignalPacket[] = Array.from({ length: 8 }, () => ({
      fromIdx: Math.floor(Math.random() * nodeCount),
      toIdx: Math.floor(Math.random() * nodeCount),
      progress: Math.random(),
      speed: 0.008 + Math.random() * 0.009,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and render radar pulses triggered on click/tap
      for (let p = pulses.length - 1; p >= 0; p--) {
        const pulse = pulses[p];
        pulse.radius += 4.2;
        pulse.alpha = Math.max(0, 1 - pulse.radius / pulse.maxRadius);

        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(pulse.alpha * 0.28).toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Energize nodes touched by the expanding wave
        for (const node of nodes) {
          const dist = Math.hypot(node.x - pulse.x, node.y - pulse.y);
          if (Math.abs(dist - pulse.radius) < 18) {
            node.energy = Math.min(1, node.energy + 0.45);
          }
        }

        if (pulse.radius >= pulse.maxRadius) {
          pulses.splice(p, 1);
        }
      }

      // Draw network edges & nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
          a.energy = Math.max(0, a.energy - 0.018);
        }

        // Interactive vector links to pointer
        if (pointer.active && !prefersReducedMotion) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < 175) {
            const pAlpha = (1 - pDist / 175) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${pAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
            a.energy = Math.max(a.energy, (1 - pDist / 175) * 0.65);
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 165) {
            const baseAlpha = (1 - dist / 165) * 0.14;
            const boost = Math.max(a.energy, b.energy) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${Math.min(0.42, baseAlpha + boost).toFixed(3)})`;
            ctx.lineWidth = 0.8 + boost * 1.4;
            ctx.stroke();
          }
        }

        // Node glow & core
        const glowRadius = a.radius + a.energy * 3.5;
        if (a.energy > 0.05) {
          ctx.beginPath();
          ctx.arc(a.x, a.y, glowRadius * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(16, 185, 129, ${(a.energy * 0.18).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius + a.energy * 0.8, 0, Math.PI * 2);
        ctx.fillStyle =
          i % 3 === 0 || a.energy > 0.35
            ? `rgba(16, 185, 129, ${(0.46 + a.energy * 0.45).toFixed(2)})`
            : `rgba(34, 211, 238, ${(0.38 + a.energy * 0.45).toFixed(2)})`;
        ctx.fill();
      }

      // Draw animated security telemetry packets along nearby edges
      if (!prefersReducedMotion) {
        for (const pkt of packets) {
          const from = nodes[pkt.fromIdx];
          const to = nodes[pkt.toIdx];
          if (!from || !to) continue;

          const dist = Math.hypot(to.x - from.x, to.y - from.y);
          if (dist > 220 || pkt.fromIdx === pkt.toIdx || pkt.progress >= 1) {
            pkt.fromIdx = pkt.toIdx;
            const candidates: number[] = [];
            for (let k = 0; k < nodes.length; k++) {
              if (k === pkt.fromIdx) continue;
              const d = Math.hypot(nodes[k].x - nodes[pkt.fromIdx].x, nodes[k].y - nodes[pkt.fromIdx].y);
              if (d < 185) candidates.push(k);
            }
            pkt.toIdx =
              candidates.length > 0
                ? candidates[Math.floor(Math.random() * candidates.length)]
                : Math.floor(Math.random() * nodes.length);
            pkt.progress = 0;
            continue;
          }

          pkt.progress += pkt.speed;
          const px = from.x + (to.x - from.x) * pkt.progress;
          const py = from.y + (to.y - from.y) * pkt.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(52, 211, 153, 0.85)';
          ctx.fill();
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(6, 182, 212, 0.085), rgba(16, 185, 129, 0.03) 40%, transparent 72%)`;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      pulses.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 210,
        alpha: 1,
      });
      if (pulses.length > 5) pulses.shift();
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      drawFrame();
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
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
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Perspective tactical grid */}
      <div className="soc-grid-bg absolute inset-0 opacity-90" />

      {/* Interactive pointer-tracking SOC spotlight */}
      <div ref={spotlightRef} className="absolute inset-0 transition-opacity duration-300" />

      {/* Ambient deep cybersecurity slate/cobalt/emerald depth */}
      <div
        className="absolute -top-52 left-1/4 h-[580px] w-[580px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.16) 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -left-32 h-[460px] w-[460px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(30,58,138,0.22) 0%, transparent 72%)' }}
      />
      <div
        className="absolute bottom-0 right-1/5 h-[480px] w-[480px] rounded-full blur-[150px]"
        style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)' }}
      />

      {/* Interactive network topology + packet streams + click radar */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-95" />

      {/* Clean radial vignette to anchor foreground typography */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(3, 7, 17, 0.72) 100%)',
        }}
      />
    </div>
  );
}
