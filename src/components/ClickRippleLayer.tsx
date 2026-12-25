import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface RippleInstance {
  id: number;
  containerTop: number;
  containerLeft: number;
  containerWidth: number;
  containerHeight: number;
  borderRadius: string;
  originX: number;
  originY: number;
  diameter: number;
}

const INTERACTIVE_SELECTOR =
  'button, a[href], [role="tab"], [role="button"], [data-interactive="true"]';

export function ClickRippleLayer() {
  const prefersReducedMotion = useReducedMotion();
  const [ripples, setRipples] = useState<RippleInstance[]>([]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let nextId = 1;
    const timeouts = new Set<number>();

    const handlePointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      const target = (event.target as HTMLElement | null)?.closest(INTERACTIVE_SELECTOR);
      if (!target) return;
      if ((target as HTMLButtonElement).disabled) return;

      const rect = target.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const style = window.getComputedStyle(target);
      const originX = event.clientX - rect.left;
      const originY = event.clientY - rect.top;
      const maxX = Math.max(originX, rect.width - originX);
      const maxY = Math.max(originY, rect.height - originY);
      const diameter = Math.hypot(maxX, maxY) * 2.05;

      const id = nextId++;
      const instance: RippleInstance = {
        id,
        containerTop: rect.top,
        containerLeft: rect.left,
        containerWidth: rect.width,
        containerHeight: rect.height,
        borderRadius: style.borderRadius || '12px',
        originX,
        originY,
        diameter,
      };

      setRipples((prev) => [...prev.slice(-5), instance]);

      const timeoutId = window.setTimeout(() => {
        timeouts.delete(timeoutId);
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 460);

      timeouts.add(timeoutId);
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      for (const t of timeouts) window.clearTimeout(t);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || ripples.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {ripples.map((r) => (
        <div
          key={r.id}
          style={{
            position: 'fixed',
            top: r.containerTop,
            left: r.containerLeft,
            width: r.containerWidth,
            height: r.containerHeight,
            borderRadius: r.borderRadius,
            overflow: 'hidden',
          }}
        >
          <span
            className="cyber-bubble-ripple"
            style={{
              width: r.diameter,
              height: r.diameter,
              left: r.originX - r.diameter / 2,
              top: r.originY - r.diameter / 2,
            }}
          />
        </div>
      ))}
    </div>
  );
}
