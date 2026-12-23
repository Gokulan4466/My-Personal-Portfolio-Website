import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { BootLoader } from './components/BootLoader';
import { ClickRippleLayer } from './components/ClickRippleLayer';
import { CyberBackground } from './components/CyberBackground';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

function isHomePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === '/' || normalized === '/index.html';
}

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateHome = () => {
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
      setPathname('/');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const showingHome = isHomePath(pathname);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#040812] text-slate-100">
        <BootLoader />
        <ClickRippleLayer />
        <CyberBackground />
        <Navbar onNavigateHome={!showingHome ? navigateHome : undefined} />
        {showingHome ? (
          <HomePage />
        ) : (
          <NotFoundPage attemptedPath={pathname} onReturnHome={navigateHome} />
        )}
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
