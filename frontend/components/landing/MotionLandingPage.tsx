'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, ShieldCheck, Smartphone } from 'lucide-react';
import { COST_TOTAL, CTA, FURNISHINGS } from './narrative/config';

const NAV_ACTS = [
  { id: 'hero', indexLabel: '01', label: 'الرؤية', pct: 0 },
  { id: 'blueprint', indexLabel: '02', label: 'المخطط', pct: 0.34 },
  { id: 'audit', indexLabel: '03', label: 'كود SBC', pct: 0.67 },
  { id: 'execution', indexLabel: '04', label: 'التسعير', pct: 1 },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

export default function MotionLandingPage() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      setProgress(clamp01(window.scrollY / maxScroll));
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      const size = target ? Number(target.getAttribute('data-cursor')) || 44 : 14;
      el.style.width = `${Math.min(size, 52)}px`;
      el.style.height = `${Math.min(size, 52)}px`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const scrollToPct = (pct: number) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    window.scrollTo({ top: pct * maxScroll, behavior: 'smooth' });
  };

  const blueprintOpacity =
    progress < 0.52
      ? clamp01((progress - 0.18) / 0.12)
      : 1 - clamp01((progress - 0.46) / 0.12);
  const japandiOpacity =
    progress < 0.82
      ? clamp01((progress - 0.48) / 0.12)
      : 1 - clamp01((progress - 0.78) / 0.12);

  const bgScale = 1.0 + Math.sin(progress * Math.PI) * 0.06;
  const activeNavIdx =
    progress < 0.22 ? 0 : progress < 0.5 ? 1 : progress < 0.8 ? 2 : 3;
  const boqCounter = Math.round(COST_TOTAL * clamp01((progress - 0.76) / 0.2));

  return (
    <div
      dir="rtl"
      className="rwaq-landing relative min-h-screen bg-[#14171D] text-[#F7F5F0] selection:bg-[#B8864B]/30"
    >
      {/* ── FULL-BLEED 8K FIXED CANVAS (Unobstructed Luxury Interiors) ── */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#14171D]">
        <div
          className="absolute inset-0 will-change-transform transition-transform duration-150 ease-out"
          style={{ transform: `scale(${bgScale.toFixed(4)})` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/landing/stage-andalus.jpg"
            alt="مجلس أندلسي معاصر 8K"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/landing/stage-blueprint.jpg"
            alt="مخطط معماري ثلاثي الأبعاد"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: blueprintOpacity }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/landing/stage-japandi.jpg"
            alt="صالة ياباندي 8K"
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
            style={{ opacity: japandiOpacity }}
          />
        </div>

        {blueprintOpacity > 0.35 && (
          <div
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#B8864B]/25 to-transparent"
            style={{ animation: 'rwaq-scan 4s ease-in-out infinite' }}
          />
        )}

        {/* Minimal bottom-only scrim so 85% of every room shines completely clear */}
        <div className="absolute inset-x-0 bottom-0 h-[42vh] bg-gradient-to-t from-[#14171D]/92 via-[#14171D]/35 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#14171D]/70 to-transparent" />
      </div>

      {/* Subtle difference-blend cursor dot */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden h-3.5 w-3.5 rounded-full bg-[#F7F5F0] mix-blend-difference transition-[width,height] duration-200 lg:block"
        style={{ transform: 'translate3d(-40px, -40px, 0)' }}
      />

      {/* ── Minimal Floating Top Nav ── */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10">
          <Link href="/" data-cursor="48" className="inline-flex items-baseline gap-2">
            <span className="font-kufi text-xl font-extrabold text-[#B8864B]">رِواق</span>
            <span dir="ltr" className="font-plex-mono text-[10px] tracking-[0.26em] text-[#F7F5F0]/75">
              RWAQ AI
            </span>
          </Link>

          <nav aria-label="التنقل الرئيسي" className="flex items-center gap-2">
            <Link
              href="/studio2d"
              data-cursor="42"
              className="rounded-pill border border-[#F7F5F0]/15 bg-[#14171D]/45 px-3.5 py-1.5 text-xs font-medium text-[#F7F5F0]/85 backdrop-blur-md transition-colors hover:border-[#B8864B]"
            >
              استوديو 2D
            </Link>
            <Link
              href="/maarad"
              data-cursor="42"
              className="hidden sm:inline-flex rounded-pill border border-[#F7F5F0]/15 bg-[#14171D]/45 px-3.5 py-1.5 text-xs font-medium text-[#F7F5F0]/85 backdrop-blur-md transition-colors hover:border-[#B8864B]"
            >
              المعرض
            </Link>
            <Link
              href="/projects"
              data-cursor="42"
              className="hidden md:inline-flex rounded-pill border border-[#F7F5F0]/15 bg-[#14171D]/45 px-3.5 py-1.5 text-xs font-medium text-[#F7F5F0]/85 backdrop-blur-md transition-colors hover:border-[#B8864B]"
            >
              مشاريعي
            </Link>
            <Link
              href={CTA.primaryHref}
              data-cursor="48"
              className="rounded-pill bg-[#B8864B] px-5 py-1.5 text-xs font-bold text-[#14171D] transition-all hover:bg-[#cb985c]"
            >
              الاستوديو 3D
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Minimal Bottom Act Dock ── */}
      <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-pill border border-[#B8864B]/35 bg-[#14171D]/75 px-3 py-1.5 shadow-2xl backdrop-blur-xl">
        {NAV_ACTS.map((act, idx) => {
          const isActive = idx === activeNavIdx;
          return (
            <button
              key={act.id}
              type="button"
              data-cursor="40"
              onClick={() => scrollToPct(act.pct)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-pill px-3 py-1 text-xs font-medium transition-all ${
                isActive
                  ? 'bg-[#B8864B] font-bold text-[#14171D]'
                  : 'text-[#F7F5F0]/70 hover:text-[#F7F5F0]'
              }`}
            >
              <span dir="ltr" className="font-plex-mono text-[10px]">
                {act.indexLabel}
              </span>
              <span className="hidden sm:inline">{act.label}</span>
            </button>
          );
        })}
      </div>

      {/* ── CLEAN, ULTRA-MINIMAL EDITORIAL CONTENT (Zero Clutter) ── */}
      <main className="relative z-10">
        {/* ACT 01: Open Andalusian Majlis — Compact Bottom Editorial Bar */}
        <section className="flex min-h-[100svh] items-end px-6 pb-24 sm:px-12 lg:px-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-kufi text-3xl font-extrabold leading-tight text-[#F7F5F0] drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)] sm:text-5xl">
                صمّم <span className="rwaq-text-outline">مساحتك</span>{' '}
                <span className="text-[#B8864B]">بالضوء والذكاء</span>
              </h1>
              <p className="mt-2 font-plex-arabic text-xs text-[#F7F5F0]/80 sm:text-sm">
                مخطط 2D · استوديو 3D فيزيائي · تدقيق SBC 201 · رندرة 8K
              </p>
            </div>

            <Link
              href="/studio"
              data-cursor="52"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-pill bg-[#B8864B] px-7 py-3 text-sm font-bold text-[#14171D] shadow-lg shadow-[#B8864B]/30 transition-all hover:-translate-y-0.5 hover:bg-[#cb985c] sm:self-auto"
            >
              <span>ابدأ التصميم 3D</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* ACT 02: Open CAD Blueprint — Crisp Minimal Caption */}
        <section className="flex min-h-[100svh] items-end px-6 pb-24 sm:px-12 lg:px-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span dir="ltr" className="font-plex-mono text-[11px] tracking-[0.24em] text-[#B8864B]">
                02 — 2D BLUEPRINT &amp; SCAN-TO-3D
              </span>
              <h2 className="mt-1 font-kufi text-2xl font-extrabold text-[#F7F5F0] sm:text-4xl">
                هندسة <span className="rwaq-text-outline">1:1</span> قبل التنفيذ
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-[#F7F5F0]/85">
              <span className="rounded-pill border border-[#B8864B]/40 bg-[#14171D]/60 px-3.5 py-1.5 backdrop-blur-md">
                3,694+ قطعة محلية
              </span>
              <span className="rounded-pill border border-[#B8864B]/40 bg-[#14171D]/60 px-3.5 py-1.5 backdrop-blur-md">
                Scan-to-3D · استيراد .glb
              </span>
            </div>
          </div>
        </section>

        {/* ACT 03: Open Japandi 8K — Compact Emerald SBC Strip */}
        <section className="flex min-h-[100svh] items-end px-6 pb-24 sm:px-12 lg:px-20">
          <div className="mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#34D399]">
                <ShieldCheck className="h-4 w-4 text-[#1E6B52]" />
                معتمد هندسياً — SBC 201 &amp; Neufert
              </span>
              <h2 className="mt-1 font-kufi text-2xl font-extrabold text-[#F7F5F0] sm:text-4xl">
                ممرات حركة <span className="text-[#B8864B]">مدققة آلياً</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-5 rounded-2xl border border-[#1E6B52]/65 bg-[#14171D]/70 px-5 py-3 backdrop-blur-xl">
              <div>
                <div dir="ltr" className="font-plex-mono text-base font-bold text-[#34D399]">1.12m</div>
                <div className="text-[10px] text-[#F7F5F0]/75">ممر SBC</div>
              </div>
              <div className="h-7 w-px bg-[#F7F5F0]/15" />
              <div>
                <div dir="ltr" className="font-plex-mono text-base font-bold text-[#B8864B]">3.95m</div>
                <div className="text-[10px] text-[#F7F5F0]/75">زاوية الشاشة</div>
              </div>
              <div className="h-7 w-px bg-[#F7F5F0]/15" />
              <div>
                <div dir="ltr" className="font-plex-mono text-base font-bold text-[#34D399]">0</div>
                <div className="text-[10px] text-[#F7F5F0]/75">تصادمات</div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT 04: Clean Finale — Compact Live BOQ Strip Only (Zero Marquee Clutter) */}
        <section className="flex min-h-[100svh] flex-col justify-end pb-24 pt-20">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-12 lg:px-20">
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#B8864B]/35 bg-[#14171D]/78 p-6 backdrop-blur-xl lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span dir="ltr" className="block font-plex-mono text-[10px] tracking-[0.22em] text-[#B8864B]">
                    LIVE BOQ — {FURNISHINGS.length} ITEMS
                  </span>
                  <span dir="ltr" className="font-plex-mono text-3xl font-bold text-[#F7F5F0]">
                    {(boqCounter || COST_TOTAL).toLocaleString('en-US')}{' '}
                    <span className="text-sm text-[#B8864B]">SAR</span>
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#F7F5F0]/12 bg-[#1B1F27]/80 px-3 py-2">
                    <FileText className="h-3.5 w-3.5 text-[#B8864B]" />
                    تقرير PDF + 15% VAT
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#F7F5F0]/12 bg-[#1B1F27]/80 px-3 py-2">
                    <Smartphone className="h-3.5 w-3.5 text-[#B8864B]" />
                    معاينة AR 1:1
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/maarad"
                  className="rounded-pill border border-[#F7F5F0]/20 bg-[#1B1F27]/70 px-5 py-3 text-xs font-semibold text-[#F7F5F0] hover:border-[#B8864B]"
                >
                  معرض التصاميم
                </Link>
                <Link
                  href="/studio"
                  data-cursor="54"
                  className="inline-flex items-center gap-2 rounded-pill bg-[#B8864B] px-7 py-3 text-sm font-bold text-[#14171D] shadow-lg shadow-[#B8864B]/30 hover:bg-[#cb985c]"
                >
                  <span>ابدأ التصميم مجاناً</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
