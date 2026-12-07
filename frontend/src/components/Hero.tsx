import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, PhoneCall, ArrowUpRight } from 'lucide-react';
import { getExpertiseCards } from '../utils/db';
import TextMorph from './TextMorph';

// Ease out cubic helper
function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

interface StatProps {
  icon: string;
  target: number;
  decimals: number;
  suffix: string;
  label: string;
  delay: number;
  duration: number;
  trigger: boolean;
}

const StatCounter = ({ icon, target, decimals, suffix, label, delay, duration, trigger }: StatProps) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    const timeout = setTimeout(() => {
      const startTime = performance.now();
      let animId: number;

      const animate = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = easeOutCubic(progress) * target;
        setVal(current);
        if (progress < 1) {
          animId = requestAnimationFrame(animate);
        } else {
          setVal(target);
        }
      };

      animId = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animId);
    }, delay);

    return () => clearTimeout(timeout);
  }, [trigger, target, duration, delay]);

  return (
    <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-left">
      <span
        style={{ fontFamily: '"BubbledotICG-FinePos", "Geist Pixel Circle", monospace' }}
        className="text-white text-2xl sm:text-3xl md:text-[32px] leading-none select-none flex-shrink-0"
      >
        {icon}
      </span>
      <div className="flex flex-col items-start">
        <div className="text-white font-semibold text-lg sm:text-xl md:text-2xl tracking-tight tabular-nums leading-tight font-sans">
          {val.toFixed(decimals)}
          {suffix}
        </div>
        <div className="text-[#8e8e8e] text-[11px] sm:text-xs leading-tight whitespace-nowrap font-sans">
          {label}
        </div>
      </div>
    </div>
  );
};

export const Hero = ({ onOpenPlanner }: { onOpenPlanner?: () => void }) => {
  const [activeModal, setActiveModal] = useState<'project' | 'portfolio' | null>(null);
  const [statsTrigger, setStatsTrigger] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Dynamic expertise words loaded from local storage database
  const [dynamicCards, setDynamicCards] = useState<any[]>([]);

  useEffect(() => {
    setDynamicCards(getExpertiseCards());

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'pf_expertise_cards') {
        setDynamicCards(getExpertiseCards());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const expertiseWords = (dynamicCards.length > 0
    ? dynamicCards
        .map((c) => (typeof c === 'string' ? c : c.text))
        .map((t) => t.replace(/^[^\p{L}\p{N}]+/u, '').trim())
        .filter((t) => t.length > 0)
    : [
        'AI Integrated Solutions',
        '3D Web Designing',
        'Mobile App Development',
        'Brand Identity',
        'UI/UX Web Designing',
        'Photography & Videography',
        'Video Editing',
        'Logo Design',
        'Content Writing',
      ]
  ).join('\n');

  // IntersectionObserver for stats counter
  useEffect(() => {
    if (!statsRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setStatsTrigger(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative z-20 w-full min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between items-center pt-24 sm:pt-28 pb-6 sm:pb-8 px-4 sm:px-8 overflow-hidden bg-black text-center select-none">
      {/* ── Exact CloudFront Background Video ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden bg-black z-0 pointer-events-none select-none">
        <video
          className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260809_012548_ef22562c-c0ae-4816-ad9d-f8922af4e6a7.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      {/* ── Soft Gradient Transition at Base to blend into subsequent sections ── */}
      <div className="absolute bottom-0 left-0 right-0 h-28 sm:h-36 pointer-events-none z-10 overflow-hidden bg-gradient-to-b from-transparent via-[#070512]/60 to-[#070512]" />

      {/* ── Center Hero Section Content ── */}
      <div className="relative z-20 w-full max-w-5xl flex-1 flex flex-col items-center justify-center my-auto py-2">
        {/* Trust row ("Trusted by 2000+ Enterprises") */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center mb-4 sm:mb-6"
        >
          {/* 3 Overlapping Avatar Rings with dark outer padding & white inner icons */}
          <div className="flex items-center group/avatars">
            <div className="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] rounded-full bg-[#28282a] border border-white/40 p-[5px] flex items-center justify-center z-[1] transition-transform duration-300 group-hover/avatars:-translate-y-0.5">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#111] text-[13px] sm:text-[14px]">
                <i className="fa-brands fa-microsoft" />
              </div>
            </div>

            <div className="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] rounded-full bg-[#28282a] border border-white/40 p-[5px] flex items-center justify-center -ml-[15px] sm:-ml-[17px] z-[2] transition-transform duration-300 group-hover/avatars:-translate-y-1">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#111] text-[13px] sm:text-[14px]">
                <i className="fa-brands fa-amazon" />
              </div>
            </div>

            <div className="w-[36px] h-[36px] sm:w-[42px] sm:h-[42px] rounded-full bg-[#28282a] border border-white/40 p-[5px] flex items-center justify-center -ml-[15px] sm:-ml-[17px] z-[4] transition-transform duration-300 group-hover/avatars:-translate-y-0.5">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-[#111] text-[13px] sm:text-[14px]">
                <i className="fa-brands fa-google" />
              </div>
            </div>
          </div>

          {/* Overlapping Trust Pill */}
          <div className="h-[36px] sm:h-[42px] bg-[#28282a] border border-white/40 rounded-full -ml-[15px] sm:-ml-[17px] pl-[21px] sm:pl-[24px] pr-4 sm:pr-5 flex items-center z-[3]">
            <span className="font-sans font-medium text-xs sm:text-[13.5px] text-[#c4c2c3] whitespace-nowrap">
              Trusted by 2000+ Enterprises
            </span>
          </div>
        </motion.div>

        {/* 2-Line Retro Dot-Matrix Display Headline (Solid White, No gradient) */}
        <h1
          style={{ fontFamily: '"BubbledotICG-FinePos", "Geist Pixel Circle", monospace' }}
          className="text-white text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[80px] font-normal uppercase leading-[1.08] tracking-[-0.04em] max-sm:tracking-[-0.08em] flex flex-col items-center justify-center m-0"
        >
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="block whitespace-nowrap overflow-hidden"
          >
            WHERE INNOVATION
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="block whitespace-nowrap overflow-hidden"
          >
            BEGINS TO EVOLVE
          </motion.span>
        </h1>

        {/* Hero Subhead Copy */}
        <motion.p
          initial={{ opacity: 0, y: 22, scale: 0.98, filter: 'blur(6px)' }}
          animate={{ opacity: 0.8, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="text-[#d0d0d0] text-sm sm:text-base md:text-[18px] font-normal leading-relaxed text-center max-w-[560px] mx-auto mt-4 sm:mt-5 mb-6 sm:mb-7 font-sans px-2"
        >
          Lumiora designs and develops premium websites, high-performance web & mobile applications, and scalable digital marketing strategies that help ambitious businesses grow faster.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.96, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 z-30"
        >
          {/* Glowing White "Get Started / Connect with Us" Primary CTA */}
          <button
            onClick={onOpenPlanner}
            className="group relative inline-flex items-center justify-center bg-white text-black font-sans font-semibold text-xs sm:text-sm px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_0_22px_rgba(255,255,255,0.32),0_0_44px_rgba(255,255,255,0.12)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.25),0_0_30px_rgba(255,255,255,0.5),0_0_60px_rgba(255,255,255,0.2)] hover:-translate-y-0.5 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
          >
            <span className="flex items-center gap-1.5">
              GET STARTED
              <PhoneCall className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </button>

          {/* Secondary CTA */}
          <button
            onClick={() => setActiveModal('portfolio')}
            className="group relative inline-flex items-center justify-center bg-[#28282a] hover:bg-[#323234] text-[#c8c8c8] hover:text-white font-sans font-medium text-xs sm:text-sm px-6 sm:px-7 py-3 sm:py-3.5 rounded-full border border-white/20 shadow-[0_4px_14px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
          >
            <span className="flex items-center gap-1">
              EXPLORE OUR WORK
              <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
            </span>
          </button>
        </motion.div>

        {/* Dynamic Expertise Morph under CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-5 sm:mt-6 flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="flex items-center justify-center gap-2 mb-1 select-none">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/70 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
            </span>
            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8e8e8e] font-sans">
              OUR EXPERTISE
            </span>
          </div>

          <div className="h-7 sm:h-8 flex items-center justify-center">
            <TextMorph
              words={expertiseWords}
              color="#FFFFFF"
              glass={false}
              transition={{
                type: 'tween',
                duration: 0.85,
                delay: 1.2,
                ease: 'easeInOut',
              }}
              font={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: 'clamp(0.9rem, 1.8vw, 1.15rem)',
                textAlign: 'center',
                lineHeight: '1.2em',
                letterSpacing: '-0.01em',
              }}
            />
          </div>
        </motion.div>
      </div>

      {/* ── Stats Footer (4 Metrics with Ease-out count up) ── */}
      <div
        ref={statsRef}
        className="relative z-20 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-3 border-t border-white/10"
      >
        <StatCounter
          icon="<"
          target={120}
          decimals={0}
          suffix="ms"
          label="Inference Time"
          delay={480}
          duration={1500}
          trigger={statsTrigger}
        />
        <StatCounter
          icon="%"
          target={99.99}
          decimals={2}
          suffix="%"
          label="Platform Uptime"
          delay={570}
          duration={1580}
          trigger={statsTrigger}
        />
        <StatCounter
          icon="*"
          target={24}
          decimals={0}
          suffix="/7"
          label="Autonomous Runtime"
          delay={660}
          duration={1660}
          trigger={statsTrigger}
        />
        <StatCounter
          icon="#"
          target={2.4}
          decimals={1}
          suffix="M"
          label="Context Windows"
          delay={750}
          duration={1740}
          trigger={statsTrigger}
        />
      </div>

      {/* Modern Dialog Modals */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xl">
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="max-w-md w-full p-8 rounded-3xl text-center bg-[#151518] border border-white/10 shadow-2xl relative"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-white p-2 rounded-full hover:bg-white/5 transition-all duration-200"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold font-sans mb-3 text-white">
                {activeModal === 'project' ? 'Start Your Project' : 'Our Portfolio'}
              </h3>
              <p className="text-[#a0a0a0] text-sm leading-relaxed mb-8">
                {activeModal === 'project'
                  ? "Let's align on your next digital milestone. We will get back to you within 24 hours."
                  : 'We craft top-tier software and premium identity suites. Explore our latest work and case studies.'}
              </p>
              <button
                onClick={() => setActiveModal(null)}
                className="w-full py-4 font-bold rounded-full text-black bg-white hover:bg-stone-100 transition-all duration-300 shadow-lg shadow-white/10 cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
