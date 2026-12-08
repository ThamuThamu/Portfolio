import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowRight, Github, MapPin, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { profile } from '../data/profile';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ExternalLink } from '../components/ExternalLink';
import { ResumeDownloadButton } from '../components/ResumeDownloadButton';
import { NeuralHeroFallback } from '../graphics/NeuralHeroFallback';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useWebGLSupport } from '../hooks/useWebGLSupport';

const LazyNeuralHeroCanvas = lazy(
  () => import('../graphics/NeuralHeroCanvas')
);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const webglSupported = useWebGLSupport();

  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [userPaused, setUserPaused] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const github = profile.socialLinks.find((s) => s.id === 'github');
  const shouldRender3D = webglSupported && !prefersReducedMotion;
  const isCanvasPaused = !inViewport || !tabVisible || userPaused;

  useEffect(() => {
    const handleVisibility = () => {
      setTabVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    setMouseOffset({ x: nx, y: ny });
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setMouseOffset({ x: 0, y: 0 })}
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-slate-800/80 bg-[#0B111E]/95 p-6 sm:p-10 lg:p-14"
    >
      {/* Subtle ambient cyan & violet gradient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#22D3EE]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-[#8B5CF6]/12 blur-3xl"
      />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Accessible HTML Hero Content */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-3.5 py-1 text-xs font-medium text-[#22D3EE]">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              {profile.availabilityStatus}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <div className="space-y-3">
            <motion.p
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="text-sm font-medium tracking-wide text-slate-300 sm:text-base"
            >
              {profile.introGreeting}
            </motion.p>

            <motion.h1
              id="hero-heading"
              custom={0.14}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="text-4xl font-bold tracking-tight text-gradient-ai sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]"
            >
              {profile.heroHeadline}
            </motion.h1>

            <motion.p
              custom={0.2}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-wide text-[#22D3EE] sm:text-base"
            >
              {profile.headline}
            </motion.p>

            <motion.p
              custom={0.26}
              initial="hidden"
              animate="visible"
              variants={itemVariants}
              className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {profile.heroSubheadline}
            </motion.p>
          </div>

          <motion.div
            custom={0.32}
            initial="hidden"
            animate="visible"
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#080C14] transition-colors hover:bg-[#38BDF8]"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {github && (
              <ExternalLink
                href={github.href}
                showIcon={false}
                className="rounded-lg border border-slate-700/80 bg-[#121C2C] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub</span>
              </ExternalLink>
            )}

            <ResumeDownloadButton variant="outline" />
          </motion.div>
        </div>

        {/* Right: Decorative Lazy-Loaded 3D Neural Network Core */}
        <div className="relative h-[280px] min-w-0 max-w-full sm:h-[340px] lg:col-span-5 lg:h-[380px]">
          <div
            aria-hidden="true"
            className="relative h-full w-full rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.09),rgba(139,92,246,0.06)_52%,transparent_78%)]"
          >
            {shouldRender3D ? (
              <ErrorBoundary fallback={<NeuralHeroFallback />}>
                <Suspense fallback={<NeuralHeroFallback />}>
                  <div className="h-full w-full overflow-hidden rounded-2xl">
                    <LazyNeuralHeroCanvas
                      paused={isCanvasPaused}
                      mouseOffset={mouseOffset}
                    />
                  </div>
                </Suspense>
              </ErrorBoundary>
            ) : (
              <NeuralHeroFallback />
            )}
          </div>

          {shouldRender3D && (
            <button
              type="button"
              onClick={() => setUserPaused((prev) => !prev)}
              aria-label={
                userPaused
                  ? 'Resume background 3D animation'
                  : 'Pause background 3D animation'
              }
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#080C14]/85 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 backdrop-blur-sm transition-colors hover:border-[#22D3EE]/50 hover:text-[#22D3EE]"
            >
              {userPaused ? (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
