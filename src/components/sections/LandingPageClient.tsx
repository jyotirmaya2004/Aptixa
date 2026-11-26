'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Calculator,
  PieChart,
  Code2,
  LogIn,
} from 'lucide-react';
import { gsap, useGSAP } from '@/lib/gsap';
import type { Category } from '@/types';

/* ─── Category Icon Map ─────────────────────────────────────────── */
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string; 'aria-hidden'?: 'true' }>> = {
  Calculator,
  Brain,
  BookOpen,
  PieChart,
  Code2,
};

/* ─── 4 Core AI Pillars Data ────────────────────────────────────── */
const AI_PILLARS = [
  {
    id: 'vision',
    badge: 'Edge Computer Vision',
    title: 'Real-Time Live Camera Proctoring',
    subtitle: 'Zero Cloud GPU Cost · 100% Client Privacy',
    description:
      'Detects gaze deviations, head-pose angles (yaw/pitch via 3D Perspective-n-Point), multiple faces, and unauthorized objects at 30 FPS. All inference runs in your browser via WebAssembly — no video ever leaves your machine.',
    metrics: [
      { label: 'Inference Speed', value: '30 FPS' },
      { label: 'Cloud Server Cost', value: '$0.00 / mo' },
      { label: 'Candidate Privacy', value: '100% Local' },
    ],
    features: [
      'MediaPipe 468-point 3D FaceMesh & Iris Gaze Tracking',
      'INT8 Quantized YOLOv8n Object Detector (phones, books)',
      'Continuous Decay Integrity Score with encrypted audit trail',
    ],
  },
  {
    id: 'irt',
    badge: 'Psychometrics & CAT',
    title: 'Item Response Theory (2PL) Adaptive Engine',
    subtitle: '42% Faster Assessment Convergence',
    description:
      'Rather than serving fixed, random questions, Aptixa models your latent capability (θ) dynamically. It selects the next question that maximizes Fisher Information, delivering an assessment precisely tailored to your cognitive frontier.',
    metrics: [
      { label: 'Model', value: '2PL IRT + CAT' },
      { label: 'Efficiency Gain', value: '+42%' },
      { label: 'Optimization', value: 'Fisher Info' },
    ],
    features: [
      'Real-time latent capability estimation via Newton-Raphson',
      'Dynamic item difficulty (b) and discrimination power (a)',
      'Zone of Proximal Development targeting — zero trivial questions',
    ],
  },
  {
    id: 'bkt',
    badge: 'Cognitive Diagnosis',
    title: 'Bayesian Knowledge Tracing (BKT)',
    subtitle: 'Subtopic Mastery Modeling Across 80+ Concepts',
    description:
      'Tracks your hidden mastery probability over time using slip and guess modeling. Immediately deconstructs assessment results into strong foundation pillars and urgent conceptual weaknesses before placement drives.',
    metrics: [
      { label: 'Granular Concepts', value: '80+ Subtopics' },
      { label: 'Probabilistic Model', value: 'Bayesian KT' },
      { label: 'Feedback Mode', value: 'Socratic Gap' },
    ],
    features: [
      'Subtopic mastery vectors updated asynchronously per attempt',
      'Contextual multi-armed bandit (Thompson Sampling) for practice',
      'Actionable conceptual remediation links instead of raw scores',
    ],
  },
  {
    id: 'pyq',
    badge: 'Autonomous Augmentation',
    title: 'Unlimited Question Bank & PYQ Engine',
    subtitle: 'Verified Reasoning with Symbolic Math Solving',
    description:
      'Ingests historical examination papers from SSC CGL, UPSC CSAT, GATE, and campus placement drives. Expands each verified PYQ into hundreds of isomorphic problems with preserved logic and symbolic math verification.',
    metrics: [
      { label: 'Question Bank', value: '50,000+' },
      { label: 'Math Verification', value: 'SymPy AST' },
      { label: 'Target Exams', value: 'Govt & Campus' },
    ],
    features: [
      'Automated OCR & LaTeX extraction from past exam papers',
      'Parametric numeric mutation powered by DeepSeek-R1 & Llama 3.3',
      'Deterministic distractor and algebraic root correctness gates',
    ],
  },
];

/* ─── FAQ Data ─────────────────────────────────────────────────── */
const FAQS = [
  {
    question: 'How does the live camera cheating detection work, and is my privacy protected?',
    answer:
      'All computer vision models (MediaPipe FaceMesh and quantized YOLOv8-nano) run 100% locally in your browser using WebAssembly and WebGL. Raw camera video frames never stream to any cloud server or database. The engine computes mathematical geometric coordinates (yaw, pitch, and iris ratios) on the edge, ensuring total candidate privacy while maintaining 30 FPS proctoring with zero server lag.',
  },
  {
    question: 'How does the Item Response Theory (IRT) recommendation engine choose questions?',
    answer:
      'Instead of administering a random or fixed quiz, our Computerized Adaptive Testing (CAT) engine uses the 2-Parameter Logistic (2PL) IRT model. It dynamically estimates your latent ability (θ) based on your responses, question difficulty (b), and discrimination power (a). Each subsequent question is chosen to maximize Fisher Information at your current ability level, converging on your true percentile in 40% fewer questions.',
  },
  {
    question: 'Are all 50,000+ practice questions, mock tests, and PYQs truly 100% free?',
    answer:
      'Yes. Aptixa is engineered with zero-cost edge computer vision, open-weights reasoning LLMs via generous free-tier APIs, and lightweight serverless infrastructure. There are no paywalls, locked tiers, or required subscriptions. Every candidate has unrestricted access to the full question bank, past year papers, and performance analytics.',
  },
  {
    question: 'How does the platform diagnose my weak and strong areas?',
    answer:
      'After every practice session or formal assessment, our Bayesian Knowledge Tracing (BKT) engine updates your latent mastery vector across 80+ granular syllabus subtopics (e.g., Quantitative → Time & Distance → Relative Speed of Trains). Your profile surfaces an explainable cognitive breakdown showing exact foundation strengths and priority remediation areas.',
  },
  {
    question: 'Which competitive exams and campus placement drives are covered?',
    answer:
      'Aptixa provides curated tracks for both major corporate placement assessments (TCS NQT, Infosys Specialist, Wipro, Cognizant, Accenture, and tech MNCs) and standardized government competitive examinations (UPSC CSAT Paper 2, SSC CGL Tier 1, Banking/IBPS PO, Railways RRB, and GATE General Aptitude).',
  },
];

export interface LandingPageClientProps {
  categories: Category[];
}

export function LandingPageClient({ categories }: LandingPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePillar, setActivePillar] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  /* ─── GSAP Scroll and Reveal Orchestration ─────────────────────── */
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Hero staggered typography reveal
        gsap.from('.hero-reveal', {
          y: 28,
          opacity: 0,
          duration: 1.0,
          ease: 'power3.out',
          stagger: 0.12,
        });

        // Floating ambient light loops
        gsap.to('.ambient-light-1', {
          y: -20,
          duration: 7,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        gsap.to('.ambient-light-2', {
          y: 16,
          duration: 9,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: 1,
        });

        // Section header scroll triggers
        gsap.utils.toArray<HTMLElement>('.scroll-header').forEach((el) => {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
            y: 24,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
          });
        });

        // Track items scroll trigger
        gsap.from('.track-pill', {
          scrollTrigger: {
            trigger: '.tracks-wrapper',
            start: 'top 80%',
          },
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.08,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="relative overflow-hidden bg-[#F8F9FF] text-[#0F172A]">
      {/* ── Ambient Soft Glow Orbs (Zero Box Shadows, Pure Background Light) ── */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="ambient-light-1 absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#1E3A8A]/[0.05] blur-[100px]" />
        <div className="ambient-light-2 absolute top-[40%] -right-40 h-[550px] w-[550px] rounded-full bg-[#C5A880]/[0.06] blur-[90px]" />
        <div className="absolute bottom-0 left-[20%] h-[450px] w-[550px] rounded-full bg-[#0F172A]/[0.03] blur-[90px]" />
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          1. HERO SECTION (Centered Editorial Typography & Direct CTAs)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-32 lg:pt-28 lg:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mx-auto max-w-3xl text-center space-y-7">
            <h1 className="font-serif tracking-tight text-[#0F172A]">
              <span className="hero-reveal block text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.04]">
                Practice, master
              </span>
              <span className="hero-reveal block text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.04] mt-1 text-[#1E3A8A]">
                and excel.
              </span>
            </h1>

            <p className="hero-reveal font-sans text-base sm:text-lg text-[#475569] leading-[1.75] max-w-2xl mx-auto">
              The standardized assessment platform powered by real-time in-browser cheating detection,
              psychometric adaptive testing, and cognitive diagnostics for campus placements and competitive examinations.
            </p>

            {/* Action Buttons */}
            <div className="hero-reveal flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/practice"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#0F172A] hover:bg-[#1E3A8A] text-white font-sans text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Start Practicing</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#0F172A]/[0.05] hover:bg-[#0F172A]/[0.09] text-[#0F172A] font-sans text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              >
                <LogIn size={16} className="text-[#1E3A8A]" aria-hidden="true" />
                <span>Sign In</span>
              </Link>
            </div>

            {/* Trust Strip */}
            <div className="hero-reveal pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-sans text-xs font-semibold text-[#64748B]">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>SSC CGL &amp; UPSC CSAT</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]" aria-hidden="true" />
                <span>TCS NQT &amp; Infosys Specialist</span>
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C5A880]" aria-hidden="true" />
                <span>IBPS PO &amp; GATE Aptitude</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          2. MODERN ANIMATED GSAP FEATURE SHOWCASE (Big Tech Style)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          
          {/* Section Heading */}
          <div className="scroll-header max-w-3xl mb-12 sm:mb-16">
            <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A] mb-3">
              Engineered for Excellence
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              Next-generation intelligence for competitive examinations.
            </h2>
          </div>

          {/* Interactive Feature Console Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Column: 4 Interactive Pillars Selectors */}
            <div className="lg:col-span-5 space-y-3">
              {AI_PILLARS.map((pillar, idx) => {
                const isActive = activePillar === idx;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillar(idx)}
                    className={`w-full text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#0F172A]'
                        : 'bg-transparent hover:bg-white/50 text-[#64748B]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#1E3A8A] uppercase tracking-wider">
                        {pillar.badge}
                      </span>
                      <ChevronRight
                        size={16}
                        className={`transition-transform duration-200 ${
                          isActive ? 'rotate-90 text-[#1E3A8A]' : 'opacity-40'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className={`font-serif text-xl sm:text-2xl font-bold leading-snug ${
                      isActive ? 'text-[#0F172A]' : 'text-[#334155]'
                    }`}>
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#64748B] mt-1.5 line-clamp-2 leading-relaxed">
                      {pillar.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Live Dynamic Display Panel for Selected Pillar */}
            <div className="lg:col-span-7">
              {(() => {
                const current = AI_PILLARS[activePillar] ?? AI_PILLARS[0]!;
                return (
                  <div className="rounded-3xl bg-white p-7 sm:p-10 space-y-8 transition-all duration-300">
                    <div className="space-y-3">
                      <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider text-[#1E3A8A]">
                        {current.badge}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F172A]">
                        {current.title}
                      </h3>
                      <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
                        {current.description}
                      </p>
                    </div>

                    {/* Metric Badges Strip */}
                    <div className="grid grid-cols-3 gap-3 py-4">
                      {current.metrics.map((m) => (
                        <div key={m.label} className="p-4 rounded-2xl bg-slate-50 text-center">
                          <p className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A]">
                            {m.value}
                          </p>
                          <p className="font-sans text-[0.6875rem] font-semibold text-[#64748B] mt-1 uppercase tracking-wider">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Feature Checkpoints */}
                    <div className="space-y-3 pt-2">
                      <p className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                        Key Architectural Capabilities
                      </p>
                      {current.features.map((feat) => (
                        <div key={feat} className="flex items-start gap-3 text-xs sm:text-sm text-[#334155]">
                          <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          3. CURRICULAR TRACKS (Fluid, Open Editorial Presentation)
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          
          <div className="scroll-header max-w-3xl mb-12 sm:mb-16">
            <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A] mb-3">
              Standardized Curricula
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              Assessment tracks for every domain.
            </h2>
          </div>

          <div className="tracks-wrapper grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {categories.map((cat, idx) => {
              const Icon = ICON_MAP[cat.icon] ?? BookOpen;
              const indexStr = String(idx + 1).padStart(2, '0');

              return (
                <Link
                  key={cat.id}
                  href={`/quiz/${cat.id}`}
                  className="track-pill group p-6 sm:p-7 rounded-2xl bg-white hover:bg-white/90 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="h-10 w-10 rounded-xl bg-[#0F172A]/[0.05] group-hover:bg-[#1E3A8A]/[0.09] flex items-center justify-center transition-colors">
                        <Icon size={18} className="text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#94A3B8]">
                        {indexStr}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0F172A] group-hover:text-[#1E3A8A] transition-colors">
                        {cat.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#64748B] mt-2 leading-relaxed line-clamp-2">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-6 flex items-center justify-between text-xs font-semibold text-[#1E3A8A]">
                    <span className="font-mono">{cat.topics.length} Subtopics</span>
                    <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>Launch Track</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          4. PROPER ANIMATED GSAP FAQ ACCORDION SECTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 lg:py-32">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          
          <div className="scroll-header text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <span className="block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#1E3A8A] mb-3">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0F172A] leading-[1.1]">
              Everything you need to know.
            </h2>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 font-serif text-lg sm:text-xl font-bold text-[#0F172A] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-[#64748B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#1E3A8A]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 sm:px-7 sm:pb-7 font-sans text-sm sm:text-base text-[#475569] leading-relaxed animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5. SEAMLESS CLEAN CALL TO ACTION
      ═══════════════════════════════════════════════════════════════ */}
      <section className="relative py-20 md:py-28 bg-[#0F172A] text-white">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center space-y-8">
          <span className="inline-block font-sans text-xs font-bold uppercase tracking-[0.2em] text-[#C5A880]">
            Always Free & Open Access
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.08]">
            Your next placement offer starts here.
          </h2>
          <p className="font-sans text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Experience real-time AI proctored practice, computerized adaptive assessments,
            and complete concept mastery tracking at zero cost.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-[#0F172A] font-sans text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Create Free Account</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/practice"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-white font-sans text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
            >
              <span>Practice Without Account</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
