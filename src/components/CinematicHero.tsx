import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface CinematicHeroProps {
  onHeroPastChange: (isPast: boolean) => void;
}

export function CinematicHero({ onHeroPastChange }: CinematicHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const moment1Ref = useRef<HTMLDivElement>(null);
  const moment2Ref = useRef<HTMLDivElement>(null);
  const moment3Ref = useRef<HTMLDivElement>(null);
  const moment4Ref = useRef<HTMLDivElement>(null);

  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mobileMql = window.matchMedia('(max-width: 767px)');
    const motionMql = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);

    mobileMql.addEventListener('change', onMobileChange);
    motionMql.addEventListener('change', onMotionChange);

    return () => {
      mobileMql.removeEventListener('change', onMobileChange);
      motionMql.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Header state observer when reduced motion is active
  useEffect(() => {
    if (!prefersReducedMotion || !sectionRef.current) return;

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'bottom top+=80',
      onEnter: () => onHeroPastChange(true),
      onLeaveBack: () => onHeroPastChange(false),
    });

    return () => trigger.kill();
  }, [prefersReducedMotion, onHeroPastChange]);

  // Master GSAP + ScrollTrigger timeline & frame-accurate video scrub engine
  useEffect(() => {
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let duration = 0;
    let isReady = false;
    let isSeeking = false;
    let pendingTime: number | null = null;
    let latestProgress = 0;
    let rafId: number | null = null;
    let initialized = false;

    const clampTime = (progress: number) => {
      if (!duration || !Number.isFinite(duration)) return 0;
      const safeMax = Math.max(0, duration - 0.04);
      return Math.min(safeMax, Math.max(0, progress * safeMax));
    };

    const performSeek = (targetTime: number) => {
      if (!isReady || !video) return;

      if (Math.abs(video.currentTime - targetTime) < 0.008) {
        if (!video.seeking) {
          isSeeking = false;
        }
        return;
      }

      if (isSeeking && video.seeking) {
        pendingTime = targetTime;
        return;
      }

      isSeeking = true;
      pendingTime = null;
      try {
        video.currentTime = targetTime;
      } catch {
        isSeeking = false;
      }
    };

    const scheduleSeek = (progress: number) => {
      latestProgress = progress;
      if (!isReady) return;

      const targetTime = clampTime(progress);
      if (rafId !== null) {
        pendingTime = targetTime;
        return;
      }

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const nextTime = pendingTime !== null ? pendingTime : clampTime(latestProgress);
        pendingTime = null;
        performSeek(nextTime);
      });
    };

    const handleSeeked = () => {
      isSeeking = false;
      if (pendingTime !== null) {
        const nextTime = pendingTime;
        pendingTime = null;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(() => {
            rafId = null;
            performSeek(nextTime);
          });
        }
      }
    };

    const initVideoMetadata = () => {
      if (initialized) return;
      if (!video.duration || !Number.isFinite(video.duration) || video.duration <= 0) return;

      initialized = true;
      duration = video.duration;
      isReady = true;
      video.pause();

      const initialTime = clampTime(latestProgress);
      if (Math.abs(video.currentTime - initialTime) >= 0.01) {
        performSeek(initialTime);
      }
    };

    video.addEventListener('loadedmetadata', initVideoMetadata);
    video.addEventListener('loadeddata', initVideoMetadata);
    video.addEventListener('seeked', handleSeeked);

    if (video.readyState >= 1) {
      initVideoMetadata();
    }

    const ctx = gsap.context(() => {
      const m1 = moment1Ref.current;
      const m2 = moment2Ref.current;
      const m3 = moment3Ref.current;
      const m4 = moment4Ref.current;
      const bar = progressBarRef.current;

      gsap.set(m1, { opacity: 1, y: 0, pointerEvents: 'auto' });
      gsap.set([m2, m3], { opacity: 0, y: 18, pointerEvents: 'none' });
      gsap.set(m4, { opacity: 0, y: 20, pointerEvents: 'none' });
      if (bar) {
        gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
      }

      const scrubState = { progress: 0 };

      const masterTl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.round(window.innerHeight * (isMobile ? 2.9 : 3.1))}`,
          pin: true,
          scrub: 0.25,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onLeave: () => onHeroPastChange(true),
          onEnterBack: () => onHeroPastChange(false),
          onEnter: () => onHeroPastChange(false),
        },
      });

      // Single master playhead driving video currentTime + progress hairline
      masterTl.to(
        scrubState,
        {
          progress: 1,
          duration: 10,
          ease: 'none',
          onUpdate: () => {
            const p = scrubState.progress;
            scheduleSeek(p);
            if (bar) {
              bar.style.transform = `scaleX(${p.toFixed(4)})`;
            }
          },
        },
        0
      );

      // MOMENT 01 (0.0s -> 1.85s): Camera macro opening
      masterTl.to(
        m1,
        {
          opacity: 0,
          y: -16,
          duration: 0.6,
          ease: 'power2.inOut',
          pointerEvents: 'none',
        },
        1.25
      );

      // MOMENT 02 (2.1s -> 4.25s): Levitation & rotation above golden pedestal
      masterTl
        .to(
          m2,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power2.out',
          },
          2.1
        )
        .to(
          m2,
          {
            opacity: 0,
            y: -14,
            duration: 0.5,
            ease: 'power2.inOut',
          },
          3.75
        );

      // MOMENT 03 (4.55s -> 6.85s): Profile silhouette & display illumination
      masterTl
        .to(
          m3,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power2.out',
          },
          4.55
        )
        .to(
          m3,
          {
            opacity: 0,
            y: -14,
            duration: 0.52,
            ease: 'power2.inOut',
          },
          6.3
        );

      // MOMENT 04 (7.2s -> 10.0s): Dual-angle grand finale on golden pedestal
      masterTl.to(
        m4,
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power2.out',
          pointerEvents: 'auto',
        },
        7.2
      );
    }, section);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      video.removeEventListener('loadedmetadata', initVideoMetadata);
      video.removeEventListener('loadeddata', initVideoMetadata);
      video.removeEventListener('seeked', handleSeeked);
      ctx.revert();
    };
  }, [isMobile, prefersReducedMotion, onHeroPastChange]);

  const videoSrc = isMobile ? '/videos/hero-mobile.mp4' : '/videos/hero-desktop.mp4';
  const posterSrc = isMobile
    ? '/images/hero-poster-mobile.jpg'
    : '/images/hero-poster-desktop.jpg';
  const staticFinalSrc = isMobile
    ? '/images/hero-final-mobile.jpg'
    : '/images/hero-final-desktop.jpg';

  if (prefersReducedMotion) {
    return (
      <section
        id="inicio"
        ref={sectionRef}
        aria-label="Apresentação A FONTE iPhones"
        className="relative h-[100svh] w-full overflow-hidden bg-[#080808]"
      >
        <img
          src={staticFinalSrc}
          alt="Smartphone em apresentação conceitual — A FONTE iPhones"
          className="h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/92 via-[#080808]/45 to-[#080808]/35 md:bg-gradient-to-r md:from-[#080808]/92 md:via-[#080808]/50 md:to-transparent"
        />
        <div className="relative z-10 mx-auto flex h-full max-w-[1360px] items-end px-6 pb-14 sm:px-10 md:items-center md:pb-0 lg:px-16">
          <div className="max-w-lg">
            <img
              src="/images/logo-afonte-header.png"
              alt="A FONTE iPhones"
              className="mb-6 h-11 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] sm:h-12"
            />
            <h1 className="text-[clamp(2.25rem,4.8vw,4.1rem)] font-medium leading-[1.04] text-[#F5F5F7]">
              Seu próximo iPhone
              <br />
              começa aqui.
            </h1>
            <p className="mt-4 text-base font-light text-[#E8D3A5]/90 sm:text-lg">
              Conheça uma nova experiência.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a href="#ecossistema" className="btn-primary">
                Explorar aparelhos
              </a>
              <a href="#loja" className="btn-secondary">
                Conhecer a loja
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label="Experiência cinematográfica A FONTE iPhones"
      className="relative h-[100svh] w-full overflow-hidden bg-[#080808]"
    >
      {/* Full-bleed viewport video — loads exclusively desktop OR mobile asset */}
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
      />

      {/* Localized legibility veils — zero boxes behind copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080808]/75 via-[#080808]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#080808]/88 via-[#080808]/35 to-transparent md:h-52"
      />

      {/* Narrative overlay container */}
      <div className="pointer-events-none relative z-10 mx-auto h-full max-w-[1360px] px-6 sm:px-10 lg:px-16">
        {/* MOMENT 01 — IMPACTO (bottom-right on desktop to stay clear of left camera lenses; bottom on mobile) */}
        <div
          ref={moment1Ref}
          className="absolute inset-x-6 bottom-11 flex flex-col items-start sm:inset-x-10 md:right-12 md:bottom-16 md:left-auto md:max-w-[540px] md:items-end md:text-right lg:right-16"
        >
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#E8D3A5] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] sm:text-xs">
            A FONTE® iPhones
          </p>
          <h1 className="mt-3 text-[clamp(2.15rem,4.8vw,4.25rem)] font-medium leading-[1.04] text-[#F5F5F7] drop-shadow-[0_4px_28px_rgba(0,0,0,0.85)]">
            Alguns desejos
            <br />
            merecem realidade.
          </h1>
          <div className="mt-7 inline-flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#F5F5F7]/85 drop-shadow-[0_2px_14px_rgba(0,0,0,0.9)]">
            <span>ROLE PARA EXPLORAR</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E8D3A5]/45 bg-[#080808]/40">
              <ArrowDown
                className="scroll-cue-arrow h-3.5 w-3.5 text-[#E8D3A5]"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>

        {/* MOMENT 02 — MOVIMENTO (left flank vertically centered on desktop; bottom on mobile) */}
        <div
          ref={moment2Ref}
          className="absolute inset-x-6 bottom-12 sm:inset-x-10 md:inset-y-0 md:right-auto md:left-10 md:flex md:max-w-[420px] md:items-center lg:left-16"
        >
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.05] text-[#F5F5F7] drop-shadow-[0_4px_28px_rgba(0,0,0,0.85)]">
            Muito além
            <br />
            da tecnologia.
          </h2>
        </div>

        {/* MOMENT 03 — REVELAÇÃO (right flank vertically centered on desktop; bottom on mobile) */}
        <div
          ref={moment3Ref}
          className="absolute inset-x-6 bottom-12 sm:inset-x-10 md:inset-y-0 md:right-10 md:left-auto md:flex md:max-w-[430px] md:items-center md:text-right lg:right-16"
        >
          <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.05] text-[#F5F5F7] drop-shadow-[0_4px_28px_rgba(0,0,0,0.85)]">
            Extraordinário
            <br />
            em cada detalhe.
          </h2>
        </div>

        {/* MOMENT 04 — GRANDE FINAL (clean left flank on desktop, bottom anchor on mobile) */}
        <div
          ref={moment4Ref}
          className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-[#080808]/95 via-[#080808]/60 to-transparent px-6 pt-28 pb-10 sm:px-10 md:inset-y-0 md:right-auto md:left-0 md:w-[46%] md:max-w-[540px] md:justify-center md:bg-gradient-to-r md:from-[#080808]/90 md:via-[#080808]/55 md:to-transparent md:px-10 md:py-0 lg:px-16"
        >
          <div className="max-w-md">
            <img
              src="/images/logo-afonte-header.png"
              alt="A FONTE iPhones"
              className="mb-5 h-10 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)] sm:h-11"
            />
            <h2 className="text-[clamp(1.95rem,4vw,3.45rem)] font-medium leading-[1.06] text-[#F5F5F7] drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
              Seu próximo iPhone
              <br />
              começa aqui.
            </h2>
            <p className="mt-3.5 text-[clamp(0.95rem,1.4vw,1.1rem)] font-light text-[#E8D3A5]/90 drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] md:mt-4">
              Conheça uma nova experiência.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
            <a href="#ecossistema" className="btn-primary">
              <span>Explorar aparelhos</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#loja" className="btn-secondary">
              Conhecer a loja
            </a>
          </div>
        </div>
      </div>

      {/* Ultra-minimal champagne scrub hairline at bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[2px] bg-white/[0.07]"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full bg-gradient-to-r from-[#C9A45C] to-[#E8D3A5]"
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
        />
      </div>
    </section>
  );
}
