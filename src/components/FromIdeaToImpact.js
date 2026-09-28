"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

export function FromIdeaToImpact() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /*
  ============================================================
  6 CHAPTER CINEMATIC MOVEMENT

  IMPORTANT:
  Track = 600vw
  Each chapter = 100vw

  Therefore:
  Chapter 01 = 0vw
  Chapter 02 = -100vw
  Chapter 03 = -200vw
  Chapter 04 = -300vw
  Chapter 05 = -400vw
  Chapter 06 = -500vw
  ============================================================
  */
  const xTransform = useTransform(
    scrollYProgress,
    [0, 0.166, 0.333, 0.5, 0.666, 0.833, 1],
    [
      "0vw",
      "-100vw",
      "-200vw",
      "-300vw",
      "-400vw",
      "-500vw",
      "-500vw",
    ]
  );

  const progressHeight = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  return (
    <section
      ref={containerRef}
      id="process"
      aria-labelledby="process-heading"
      className="relative h-[600vh] w-full overflow-x-clip bg-[#0A1222] text-white selection:bg-blue-600 selection:text-white"
    >
      {/* =========================================================
          CINEMATIC PINNED CONTAINER
      ========================================================= */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* =========================================================
            TOP CINEMATIC HEADER
        ========================================================= */}
        <div className="absolute top-6 left-5 sm:left-8 lg:top-8 lg:left-16 z-40 space-y-1 pointer-events-none">
          <p className="font-mono text-[9px] sm:text-[10px] tracking-[0.28em] sm:tracking-[0.4em] text-blue-400 uppercase">
            CINEMATIC PRESENTATION / WEBMASH LABS
          </p>

          <h2
            id="process-heading"
            className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white"
          >
            From Idea to Impact
          </h2>
        </div>

        {/* =========================================================
            VERTICAL PROGRESS BAR
        ========================================================= */}
        <div
          className="absolute left-3 sm:left-5 lg:left-12 top-28 sm:top-32 lg:top-28 bottom-20 sm:bottom-24 lg:bottom-28 w-[2px] bg-white/10 z-40"
          aria-hidden="true"
        >
          <motion.div
            style={{
              height: shouldReduceMotion ? "100%" : progressHeight,
            }}
            className="w-full origin-top bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.9)]"
          />
        </div>

        {/* =========================================================
            HORIZONTAL TRACK

            600vw = 6 full-screen chapters
        ========================================================= */}
        <motion.div
          style={{
            x: shouldReduceMotion ? "0vw" : xTransform,
          }}
          className="flex h-screen w-[600vw] flex-row items-stretch"
        >
          {/* =====================================================
              CHAPTER 01 — DISCOVERY
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-gradient-to-br from-[#070A12] via-[#0D1527] to-[#0A0F1D] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] opacity-20 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-blue-400 sm:text-xs">
                  CHAPTER 01 / DISCOVERY
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Laying the groundwork for success.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  Every project starts with thorough research into your business
                  goals, target audience, and customer needs. We establish a
                  clear website strategy and define conversion goals to guide
                  your custom website development.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.5)] backdrop-blur-3xl sm:space-y-6 sm:rounded-3xl sm:p-6 lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[9px] text-slate-400 sm:pb-4 sm:text-xs">
                    <span>WORKSPACE / RESEARCH BOARD v2.4</span>

                    <span className="whitespace-nowrap font-semibold text-blue-400">
                      Active Sync ✓
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-3">
                    <div className="space-y-1 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 backdrop-blur-md sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-blue-400 sm:text-[10px]">
                        PERSONA
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        Enterprise Clients
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-slate-400 sm:text-[10px]">
                        MARKET
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        Gap Analysis
                      </p>
                    </div>

                    <div className="col-span-2 space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:col-span-1 sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-slate-400 sm:text-[10px]">
                        OBJECTIVE
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        Conversion Velocity
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900 p-3 font-mono text-[10px] text-white sm:rounded-2xl sm:p-4 sm:text-xs">
                    <span className="text-slate-300">
                      Whiteboard Session: User Flow Mapping
                    </span>

                    <span className="whitespace-nowrap font-semibold text-emerald-400">
                      Completed
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHAPTER 02 — STRATEGY
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-gradient-to-br from-[#0A0F1D] via-[#0D1830] to-[#080E1B] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#60a5fa_1px,transparent_1px)] opacity-20 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-blue-400 sm:text-xs">
                  CHAPTER 02 / STRATEGY
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Architecting the system blueprint.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  We connect database architecture, cloud infrastructure,
                  secure API endpoints, and CMS pathways into a seamless,
                  high-performance blueprint.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-3 rounded-2xl border border-blue-500/30 bg-white/[0.04] p-4 shadow-[0_30px_90px_rgba(37,99,235,0.15)] backdrop-blur-3xl sm:space-y-4 sm:rounded-3xl sm:p-6 lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[9px] text-slate-400 sm:pb-4 sm:text-xs">
                    <span>SYSTEM ARCHITECTURE / TOPOLOGY</span>

                    <span className="whitespace-nowrap font-semibold text-blue-400">
                      Connected
                    </span>
                  </div>

                  <div className="space-y-2 font-mono text-[10px] sm:space-y-3 sm:text-xs">
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900 p-3 text-white sm:p-4">
                      <span>Client Request → Cloudflare Edge Proxy</span>

                      <span className="whitespace-nowrap text-blue-400">
                        TLS 1.3
                      </span>
                    </div>

                    <div className="flex justify-center">
                      <span className="font-bold text-blue-400">↓</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl bg-blue-600 p-3 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] sm:p-4">
                      <span>Next.js App Router (Serverless Engine)</span>

                      <span className="whitespace-nowrap text-blue-100">
                        Optimized
                      </span>
                    </div>

                    <div className="flex justify-center">
                      <span className="font-bold text-blue-400">↓</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-slate-900 p-3 text-white sm:p-4">
                      <span>Scalable Database Layer + ORM</span>

                      <span className="whitespace-nowrap text-emerald-400">
                        Optimized
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHAPTER 03 — DESIGN
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-gradient-to-br from-[#080E1B] via-[#0E1528] to-[#0A0F1D] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#818cf8_1px,transparent_1px)] opacity-20 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-indigo-400 sm:text-xs">
                  CHAPTER 03 / DESIGN
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Crafting premium visual interfaces.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  Drawing inspiration from elite global agencies, we assemble
                  design components, responsive desktop and mobile frames, and
                  buttery-smooth micro-interactions.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-4 rounded-2xl border border-indigo-500/30 bg-white/[0.04] p-4 shadow-[0_30px_90px_rgba(99,102,241,0.15)] backdrop-blur-3xl sm:space-y-6 sm:rounded-3xl sm:p-6 lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[9px] text-slate-400 sm:pb-4 sm:text-xs">
                    <span>FIGMA DESIGN SYSTEM / COMPONENTS</span>

                    <span className="whitespace-nowrap font-semibold text-indigo-400">
                      Auto Layout Active
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4">
                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-slate-400 sm:text-[10px]">
                        TYPOGRAPHY
                      </span>

                      <p className="text-[10px] font-bold text-white sm:text-xs">
                        Geist / Inter
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-slate-400 sm:text-[10px]">
                        PALETTE
                      </span>

                      <div className="flex space-x-1.5 pt-1">
                        <span className="h-3 w-3 rounded-full bg-white sm:h-3.5 sm:w-3.5" />
                        <span className="h-3 w-3 rounded-full bg-blue-500 sm:h-3.5 sm:w-3.5" />
                        <span className="h-3 w-3 rounded-full bg-indigo-500 sm:h-3.5 sm:w-3.5" />
                      </div>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="font-mono text-[9px] text-slate-400 sm:text-[10px]">
                        MOTION
                      </span>

                      <p className="text-[10px] font-bold text-indigo-400 sm:text-xs">
                        Framer 60fps
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-2xl sm:rounded-2xl sm:p-6">
                    <div>
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-blue-100 sm:text-[10px]">
                        PREVIEW FRAME
                      </span>

                      <p className="text-sm font-bold sm:text-lg">
                        Responsive Desktop &amp; Mobile
                      </p>
                    </div>

                    <span className="whitespace-nowrap rounded-xl bg-white/20 px-3 py-1.5 font-mono text-[10px] font-bold backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs">
                      Inspect →
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHAPTER 04 — DEVELOPMENT
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-[#04060B] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] opacity-15 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-emerald-400 sm:text-xs">
                  CHAPTER 04 / DEVELOPMENT
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Engineering clean, living code.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  Our engineering workspace comes alive with real-time VS Code
                  environments, git commits, terminal build logs, and
                  high-speed API connections.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-3 rounded-2xl border border-emerald-500/30 bg-slate-950 p-4 font-mono text-[10px] shadow-[0_30px_90px_rgba(16,185,129,0.1)] sm:space-y-4 sm:rounded-3xl sm:p-6 sm:text-xs lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-slate-400 sm:pb-4">
                    <span>VS CODE / WEBMASH PRODUCTION KERNEL</span>

                    <span className="flex items-center space-x-2 whitespace-nowrap font-semibold text-emerald-400">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      <span>LIVE COMPILE</span>
                    </span>
                  </div>

                  <div className="space-y-1.5 overflow-hidden rounded-xl border border-white/5 bg-black/80 p-3 text-emerald-400 shadow-inner sm:space-y-2 sm:rounded-2xl sm:p-4">
                    <p className="text-slate-300">
                      $ npm run build &amp;&amp; deploy --production
                    </p>

                    <p className="text-slate-300">
                      ⚡ Initializing Next.js 15 App Router...
                    </p>

                    <p className="text-slate-300">
                      ✓ Bundling static assets and server components
                    </p>

                    <p className="font-bold text-white">
                      ✓ Compiled successfully (Production Ready)
                    </p>

                    <p className="pt-2 text-blue-400">
                      Route &nbsp; &nbsp; Status &nbsp; &nbsp; Optimization
                    </p>

                    <p className="text-slate-400">
                      ┌ ○ / &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Active
                      &nbsp; &nbsp; SEO Focused
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHAPTER 05 — LAUNCH
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-gradient-to-br from-[#070A12] via-[#0B1428] to-[#0A0F1D] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] opacity-20 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-sky-400 sm:text-xs">
                  CHAPTER 05 / LAUNCH
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Deploying secure infrastructure.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  Cloud dashboards light up green. DNS routing, Cloudflare WAF
                  protection, SSL certificates, business email routing, and
                  edge hosting go live simultaneously.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-3 rounded-2xl border border-sky-500/30 bg-white/[0.04] p-4 shadow-[0_30px_90px_rgba(56,189,248,0.15)] backdrop-blur-3xl sm:space-y-4 sm:rounded-3xl sm:p-6 lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[9px] text-slate-400 sm:pb-4 sm:text-xs">
                    <span>INFRASTRUCTURE / CLOUD DASHBOARD</span>

                    <span className="whitespace-nowrap font-semibold text-emerald-400">
                      100% Operational
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono text-[10px] sm:gap-4 sm:text-xs">
                    <div className="space-y-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 backdrop-blur-md sm:rounded-2xl sm:p-4">
                      <span className="block text-[9px] text-emerald-400 sm:text-[10px]">
                        SSL CERTIFICATE
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        TLS 1.3 Active ✓
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 backdrop-blur-md sm:rounded-2xl sm:p-4">
                      <span className="block text-[9px] text-blue-400 sm:text-[10px]">
                        DNS ROUTING
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        Cloudflare Proxy ✓
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="block text-[9px] text-slate-400 sm:text-[10px]">
                        BUSINESS EMAIL
                      </span>

                      <p className="text-[11px] font-bold text-white sm:text-xs">
                        MX Verified ✓
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="block text-[9px] text-slate-400 sm:text-[10px]">
                        PRODUCTION
                      </span>

                      <p className="text-[11px] font-bold text-emerald-400 sm:text-xs">
                        LIVE DEPLOY ✓
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =====================================================
              CHAPTER 06 — GROWTH
          ===================================================== */}
          <div className="relative flex h-screen w-screen shrink-0 items-center justify-center bg-gradient-to-br from-[#080E1B] via-[#091226] to-[#04060B] px-6 sm:px-10 lg:px-28">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#6366f1_1px,transparent_1px)] opacity-20 [background-size:32px_32px]"
              aria-hidden="true"
            />

            <div className="relative z-10 grid w-full max-w-[1300px] grid-cols-1 items-center gap-6 pt-16 sm:gap-8 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pt-0">
              <div className="space-y-3 lg:col-span-5 sm:space-y-5 lg:space-y-6">
                <span className="font-mono text-[10px] font-bold tracking-widest text-blue-400 sm:text-xs">
                  CHAPTER 06 / GROWTH
                </span>

                <h3 className="text-[27px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
                  Accelerating long-term scale.
                </h3>

                <p className="max-w-xl text-sm font-light leading-relaxed text-slate-400 sm:text-base lg:text-lg">
                  Launching is only the beginning. We continuously monitor
                  analytics, optimize SEO performance, and integrate AI
                  automations to drive long-term growth.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="space-y-4 rounded-2xl border border-blue-500/30 bg-slate-900 p-4 shadow-[0_30px_90px_rgba(37,99,235,0.2)] sm:space-y-6 sm:rounded-3xl sm:p-6 lg:p-10">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3 font-mono text-[9px] text-slate-400 sm:pb-4 sm:text-xs">
                    <span>TELEMETRY / GROWTH TELEMETRY</span>

                    <span className="whitespace-nowrap font-semibold text-emerald-400">
                      Continuous Optimization
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 font-mono text-[10px] sm:gap-4 sm:text-xs">
                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="text-[9px] text-slate-400 sm:text-[10px]">
                        SEO RANKING
                      </span>

                      <p className="text-sm font-bold text-emerald-400 sm:text-lg">
                        SEO Focused
                      </p>
                    </div>

                    <div className="space-y-1 rounded-xl border border-white/10 bg-white/5 p-3 sm:rounded-2xl sm:p-4">
                      <span className="text-[9px] text-slate-400 sm:text-[10px]">
                        CORE WEB VITALS
                      </span>

                      <p className="text-sm font-bold text-blue-400 sm:text-lg">
                        Performance Ready
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-4 text-white shadow-2xl sm:rounded-2xl sm:p-5">
                    <div>
                      <span className="block font-mono text-[9px] uppercase tracking-widest text-blue-100 sm:text-[10px]">
                        AI WORKFLOWS
                      </span>

                      <p className="text-sm font-bold sm:text-lg">
                        AI-Powered Client Workflows
                      </p>
                    </div>

                    <span className="whitespace-nowrap rounded-xl bg-white/20 px-3 py-1.5 font-mono text-[10px] font-bold backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs">
                      24/7 Running
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}