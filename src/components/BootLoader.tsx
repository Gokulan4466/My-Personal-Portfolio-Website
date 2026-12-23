import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const BOOT_LINES = [
  'Initializing SOC portfolio workspace...',
  'Loading profile telemetry & security modules...',
  'Verifying UI integrity checks [OK]',
];

export function BootLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem('gv_boot_done') !== '1';
  });
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      window.sessionStorage.setItem('gv_boot_done', '1');
      return;
    }

    if (!visible) return;

    const t1 = window.setTimeout(() => setStep(1), 240);
    const t2 = window.setTimeout(() => setStep(2), 520);
    const done = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem('gv_boot_done', '1');
    }, 900);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(done);
    };
  }, [prefersReducedMotion, visible]);

  const dismiss = () => {
    setVisible(false);
    window.sessionStorage.setItem('gv_boot_done', '1');
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070b] px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio interface"
        >
          <div className="soc-glass w-full max-w-md rounded-2xl border border-slate-800/90 p-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-emerald-400" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
                  GV_SEC_BOOT :: v1.0
                </span>
              </div>
              <button
                type="button"
                onClick={dismiss}
                className="rounded px-2 py-0.5 font-mono text-xs text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Skip
              </button>
            </div>

            <div className="space-y-1.5 font-mono text-xs">
              {BOOT_LINES.map((line, index) => (
                <div
                  key={line}
                  className={`flex items-center gap-2 transition-opacity duration-200 ${
                    index <= step ? 'opacity-100' : 'opacity-25'
                  }`}
                >
                  <span className={index <= step ? 'text-emerald-400' : 'text-slate-600'}>
                    &gt;
                  </span>
                  <span className={index === step ? 'text-cyan-200' : 'text-slate-400'}>
                    {line}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
              <motion.div
                initial={{ width: '15%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.8, ease: 'easeInOut' }}
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
