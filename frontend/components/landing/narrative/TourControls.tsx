'use client';

import { Pause, Play } from 'lucide-react';
import { ACT_COPY } from './config';

interface TourControlsProps {
  activeActIndex: number;
  isAutoTour: boolean;
  onToggleAutoTour: () => void;
  onSelectAct: (index: number) => void;
}

/**
 * Interactive architectural bottom dock offering one-click Auto-Tour playback
 * and direct Act indicator navigation across the 5-Act multi-room walkthrough.
 */
export default function TourControls({
  activeActIndex,
  isAutoTour,
  onToggleAutoTour,
  onSelectAct,
}: TourControlsProps) {
  const activeAct = ACT_COPY[activeActIndex] ?? ACT_COPY[0];

  return (
    <div
      dir="rtl"
      className="pointer-events-auto fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-pill border border-[#B8864B]/40 bg-[#14171D]/92 px-4 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
    >
      {/* Auto-Tour Play / Pause Toggle */}
      <button
        type="button"
        onClick={onToggleAutoTour}
        aria-pressed={isAutoTour}
        aria-label={isAutoTour ? 'إيقاف الجولة التلقائية' : 'تشغيل الجولة التلقائية'}
        data-cursor="80"
        className={`inline-flex items-center gap-2 rounded-pill px-3.5 py-1.5 font-plex-arabic text-xs font-semibold transition-all cursor-pointer ${
          isAutoTour
            ? 'bg-[#B8864B] text-[#14171D] shadow-[0_0_16px_rgba(184,134,75,0.45)]'
            : 'border border-[#B8864B]/45 bg-[#B8864B]/15 text-[#F7F5F0] hover:bg-[#B8864B] hover:text-[#14171D]'
        }`}
      >
        {isAutoTour ? (
          <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
        )}
        <span className="whitespace-nowrap">
          {isAutoTour ? 'إيقاف الجولة' : 'جولة تلقائية'}
        </span>
      </button>

      <div className="h-4 w-px bg-[#F7F5F0]/20" aria-hidden="true" />

      {/* 5-Act Clickable Indicator Dots */}
      <nav aria-label="فصول الجولة المعمارية" className="flex items-center gap-1.5">
        {ACT_COPY.map((act, index) => {
          const isActive = index === activeActIndex;
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => onSelectAct(index)}
              aria-label={`الانتقال إلى المشهد ${act.indexLabel}: ${act.shortLabelAr}`}
              aria-current={isActive ? 'step' : undefined}
              title={`${act.indexLabel} — ${act.shortLabelAr}`}
              data-cursor="60"
              className="group flex h-8 min-w-[28px] items-center justify-center px-1 cursor-pointer"
            >
              <span
                className={`block h-2 rounded-pill transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#B8864B] shadow-[0_0_12px_rgba(184,134,75,0.7)]'
                    : 'w-2 bg-[#F7F5F0]/35 group-hover:w-4 group-hover:bg-[#B8864B]/80'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Active Act Arabic + Index Caption */}
      <div className="hidden items-center gap-2 border-r border-[#F7F5F0]/20 pr-3 sm:flex">
        <span dir="ltr" className="font-plex-mono text-[11px] font-semibold text-[#B8864B]">
          {activeAct.indexLabel}
        </span>
        <span className="whitespace-nowrap font-plex-arabic text-xs text-[#F7F5F0]/85">
          {activeAct.shortLabelAr}
        </span>
      </div>
    </div>
  );
}
