"use client";

import React, { useState } from "react";

export interface RoomPresetsBarProps {
  activePresetId?: string | null;
  activeShape: "single" | "corridor_room" | "open_plan" | "l_shape";
  onSelectPreset: (presetId: string) => void;
  onSelectShape: (shape: "single" | "corridor_room" | "open_plan" | "l_shape") => void;
  onResetEmpty: () => void;
  onOpenInspiration: () => void;
}

const PRESETS = [
  {
    id: "majlis-andalus",
    title: "مجلس أندلسي",
    icon: "weekend",
    desc: "6.2×4.8م • كنب ملكي وذهب معتق",
    badge: "الأكثر طلباً",
  },
  {
    id: "living-japandi",
    title: "صالة ياباندي",
    icon: "chair",
    desc: "5.5×4.2م • هدوء وبساطة خشبية",
    badge: "عصري",
  },
  {
    id: "bedroom-serenity",
    title: "جناح ماستر",
    icon: "bed",
    desc: "5.0×4.0م • استرخاء وألوان دافئة",
    badge: "فندقي",
  },
  {
    id: "office-exec",
    title: "مكتب تنفيذي",
    icon: "desk",
    desc: "4.5×3.8م • تركيز وأناقة عملية",
    badge: "أعمال",
  },
  {
    id: "studio-minimalist",
    title: "استوديو مفتوح",
    icon: "yard",
    desc: "6.0×4.8م • مساحة مرنة",
    badge: "بسيط",
  },
];

const SHAPES = [
  { id: "single" as const, title: "مستطيل قياسي", icon: "crop_portrait" },
  { id: "l_shape" as const, title: "شكل زاوية L", icon: "turn_sharp_right" },
  { id: "open_plan" as const, title: "صالة ومطبخ مفتوح", icon: "countertops" },
];

export default function RoomPresetsBar({
  activePresetId,
  activeShape,
  onSelectPreset,
  onSelectShape,
  onResetEmpty,
  onOpenInspiration,
}: RoomPresetsBarProps) {
  const [tab, setTab] = useState<"templates" | "shapes">("templates");

  return (
    <div
      className="pointer-events-auto absolute top-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 rounded-full bg-[#14171D]/92 border border-[#F7F5F0]/12 px-2 py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-xl max-w-[calc(100vw-240px)] overflow-x-auto scrollbar-none transition-all duration-200"
      dir="rtl"
    >
      {/* Mode Switcher Tabs */}
      <div className="flex items-center rounded-full bg-[#1B1F27] p-0.5 shrink-0">
        <button
          onClick={() => setTab("templates")}
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
            tab === "templates"
              ? "bg-[#B8864B] text-[#14171D]"
              : "text-[#F7F5F0]/70 hover:text-[#F7F5F0]"
          }`}
        >
          <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
          <span>قوالب</span>
        </button>
        <button
          onClick={() => setTab("shapes")}
          className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all cursor-pointer ${
            tab === "shapes"
              ? "bg-[#B8864B] text-[#14171D]"
              : "text-[#F7F5F0]/70 hover:text-[#F7F5F0]"
          }`}
        >
          <span className="material-symbols-outlined text-[14px]">architecture</span>
          <span>الأشكال</span>
        </button>
      </div>

      <div className="h-4 w-px bg-[#F7F5F0]/15 shrink-0" />

      {/* Templates Tab (Compact Single-Row — No Wrapping, No Overflow) */}
      {tab === "templates" ? (
        <div className="flex items-center gap-1 shrink-0">
          {PRESETS.map((p) => {
            const isActive = activePresetId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPreset(p.id)}
                className={`group flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all shrink-0 border cursor-pointer ${
                  isActive
                    ? "bg-[#B8864B] text-[#14171D] border-[#B8864B] font-bold"
                    : "bg-[#1B1F27]/70 hover:bg-[#222836] border-transparent text-[#F7F5F0]/85 hover:text-[#F7F5F0]"
                }`}
                title={p.desc}
              >
                <span className="material-symbols-outlined text-[15px] opacity-85">
                  {p.icon}
                </span>
                <span>{p.title}</span>
              </button>
            );
          })}
        </div>
      ) : (
        /* Shapes Tab */
        <div className="flex items-center gap-1 shrink-0">
          {SHAPES.map((s) => {
            const isActive = activeShape === s.id;
            return (
              <button
                key={s.id}
                onClick={() => onSelectShape(s.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-all shrink-0 border cursor-pointer ${
                  isActive
                    ? "bg-[#B8864B] text-[#14171D] border-[#B8864B] font-bold"
                    : "bg-[#1B1F27]/70 hover:bg-[#222836] border-transparent text-[#F7F5F0]/85 hover:text-[#F7F5F0]"
                }`}
              >
                <span className="material-symbols-outlined text-[15px]">
                  {s.icon}
                </span>
                <span>{s.title}</span>
              </button>
            );
          })}

          <button
            onClick={onResetEmpty}
            className="flex items-center gap-1 rounded-full bg-[#1B1F27]/70 hover:bg-error/15 hover:text-error border border-transparent hover:border-error/30 px-3 py-1 text-[11px] font-semibold text-[#F7F5F0]/70 transition-all shrink-0 cursor-pointer"
            title="إفراغ الغرفة والبدء بمخطط جديد تماماً"
          >
            <span className="material-symbols-outlined text-[15px]">delete_sweep</span>
            <span>تفريغ</span>
          </button>
        </div>
      )}

      <div className="h-4 w-px bg-[#F7F5F0]/15 shrink-0" />

      {/* Inspiration References Button */}
      <button
        onClick={onOpenInspiration}
        className="flex items-center gap-1.5 rounded-full bg-[#B8864B]/15 hover:bg-[#B8864B]/25 border border-[#B8864B]/35 px-3 py-1 text-[11px] font-bold text-[#B8864B] transition-all shrink-0 cursor-pointer"
        title="استعراض مراجع الإلهام والأنماط المعمارية السعودية"
      >
        <span className="material-symbols-outlined text-[14px]">palette</span>
        <span>الإلهام</span>
      </button>
    </div>
  );
}
