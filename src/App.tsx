import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';

const LazyProjectCaseStudyPage = lazy(
  () => import('./pages/ProjectCaseStudyPage')
);

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const scrollToTarget = () => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return true;
        }
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timer = window.setTimeout(scrollToTarget, 120);
        return () => window.clearTimeout(timer);
      }
      prevPathRef.current = pathname;
      return undefined;
    }

    if (prevPathRef.current !== pathname) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    prevPathRef.current = pathname;
    return undefined;
  }, [pathname, hash]);

  return null;
}

function CaseStudyFallback() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 text-sm text-slate-400">
      Loading case study…
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollManager />
        <div className="bg-ai-grid flex min-h-screen flex-col bg-[#080C14] text-slate-100">
          <Navbar />
          <main id="main-content" className="flex-1">
            <ErrorBoundary>
              <Suspense fallback={<CaseStudyFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/projects/:slug" element={<LazyProjectCaseStudyPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
