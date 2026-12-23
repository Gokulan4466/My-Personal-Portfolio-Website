import { useCallback, useEffect, useRef, useState } from 'react';

export function useActiveSection(sectionIds: string[]): {
  activeSection: string;
  setActiveSectionManually: (id: string) => void;
} {
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] ?? 'hero');
  const lockUntilRef = useRef<number>(0);
  const idsKey = sectionIds.join(',');

  const setActiveSectionManually = useCallback((id: string) => {
    // Keep the clicked tab active briefly while smooth scrolling settles
    lockUntilRef.current = Date.now() + 750;
    setActiveSection(id);
  }, []);

  useEffect(() => {
    const ids = idsKey ? idsKey.split(',') : [];
    if (ids.length === 0) return;

    const resolveActiveFromScroll = () => {
      if (Date.now() < lockUntilRef.current) return;

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom <= 32) {
        for (let i = ids.length - 1; i >= 0; i--) {
          if (document.getElementById(ids[i])) {
            setActiveSection(ids[i]);
            return;
          }
        }
      }

      const activationOffset = 160;
      let currentId = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationOffset) {
          currentId = id;
        } else {
          break;
        }
      }

      setActiveSection(currentId);
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        resolveActiveFromScroll();
      });
    };

    resolveActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [idsKey]);

  return { activeSection, setActiveSectionManually };
}
