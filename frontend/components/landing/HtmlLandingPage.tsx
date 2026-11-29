import Link from 'next/link';
import {
  ArrowLeft,
  Box,
  Camera,
  CheckCircle2,
  FileText,
  Grid2x2,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { COST_TOTAL, CTA, FURNISHINGS } from './narrative/config';

const PIPELINE_STEPS = [
  {
    num: '01',
    icon: Sparkles,
    title: 'وصف عربي أو مخطط 2D',
    desc: 'اكتب وصف مساحتك بالعربية أو ارفع مخططاً معمارياً ثنائي الأبعاد ليحلّله الذكاء الاصطناعي فوراً.',
    href: '/studio2d',
    linkLabel: 'جرّب استوديو 2D',
  },
  {
    num: '02',
    icon: Box,
    title: 'استوديو 3D فيزيائي متكامل',
    desc: 'حرّك الأثاث بدقة حقيقية، استورد نماذج .glb جاهزة، أو امسح أي قطعة بالكاميرا عبر Scan-to-3D.',
    href: '/studio',
    linkLabel: 'افتح الاستوديو 3D',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'تدقيق كود البناء السعودي SBC 201',
    desc: 'فحص آلي لممرات الحركة (≥ 0.90م)، زوايا الرؤية، ومنع تداخل الأثاث وفق معايير Neufert.',
    href: '/library',
    linkLabel: 'المعايير المعمارية',
  },
  {
    num: '04',
    icon: Layers,
    title: 'رندرة 1:1 وجدول كميات SAR',
    desc: 'تصيير واقعي بالعمق الهندسي، وتصدير تقرير PDF تنفيذي بمخطط 2D وضريبة 15% ومعاينة AR.',
    href: '/maarad',
    linkLabel: 'استكشف المعرض',
  },
];

export default function HtmlLandingPage() {
  return (
    <div
      dir="rtl"
      className="rwaq-landing rwaq-grain relative min-h-screen bg-[#0E1015] text-[#F5F7FA] selection:bg-[#E8C488]/25 selection:text-[#F5F7FA]"
    >
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E1015]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10">
          <Link href="/" className="inline-flex items-baseline gap-2.5">
            <span className="font-kufi text-xl font-extrabold tracking-tight text-[#E8C488]">
              رواق
            </span>
            <span dir="ltr" className="font-plex-mono text-[10px] tracking-[0.26em] text-[#98A1B0]">
              RWAQ AI
            </span>
          </Link>

          <nav aria-label="التنقل الرئيسي" className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/studio2d"
              className="rwaq-sweep relative overflow-hidden rounded-pill border border-white/10 bg-[#141821] px-3.5 py-1.5 text-xs font-medium text-[#98A1B0] transition-colors hover:border-[#E8C488]/50 hover:text-[#F5F7FA] sm:text-sm"
            >
              استوديو 2D
            </Link>
            <Link
              href="/maarad"
              className="rwaq-sweep relative overflow-hidden rounded-pill border border-white/10 bg-[#141821] px-3.5 py-1.5 text-xs font-medium text-[#98A1B0] transition-colors hover:border-[#E8C488]/50 hover:text-[#F5F7FA] sm:text-sm"
            >
              معرض التصاميم
            </Link>
            <Link
              href="/projects"
              className="rwaq-sweep relative hidden overflow-hidden rounded-pill border border-white/10 bg-[#141821] px-3.5 py-1.5 text-xs font-medium text-[#98A1B0] transition-colors hover:border-[#E8C488]/50 hover:text-[#F5F7FA] sm:inline-flex sm:text-sm"
            >
              مشاريعي
            </Link>
            <Link
              href="/library"
              className="rwaq-sweep relative hidden overflow-hidden rounded-pill border border-white/10 bg-[#141821] px-3.5 py-1.5 text-xs font-medium text-[#98A1B0] transition-colors hover:border-[#E8C488]/50 hover:text-[#F5F7FA] md:inline-flex sm:text-sm"
            >
              المعايير المعمارية
            </Link>
            <Link
              href={CTA.primaryHref}
              className="rwaq-cta !py-2 !px-5 !text-xs sm:!text-sm"
            >
              الاستوديو 3D
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 rwaq-blueprint">
        {/* Ambient animated architectural glow */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#E8C488]/10 blur-3xl animate-pulse" />
        <div className="pointer-events-none absolute bottom-0 left-1/6 h-72 w-72 rounded-full bg-[#E8C488]/5 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <div
              className="mb-4 inline-flex items-center gap-2.5 rounded-pill border border-[#E8C488]/30 bg-[#E8C488]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E8C488]"
              style={{ animation: 'rwaq-fade-up 0.6s var(--rwaq-ease) both' }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-[#E8C488]"
                  style={{ animation: 'rwaq-halo 2.4s ease-out infinite' }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E8C488]" />
              </span>
              <span>تصميم معماري مدقق وفق كود البناء السعودي SBC 201</span>
            </div>

            <h1
              className="font-kufi text-3xl font-extrabold leading-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.2]"
              style={{ animation: 'rwaq-fade-up 0.75s var(--rwaq-ease) 80ms both' }}
            >
              صمّم مساحتك المعمارية{' '}
              <span className="rwaq-gold-text">بذكاء الوكلاء</span>
            </h1>

            <p
              className="mt-5 max-w-2xl font-plex-arabic text-base leading-8 text-[#98A1B0] sm:text-lg"
              style={{ animation: 'rwaq-fade-up 0.85s var(--rwaq-ease) 160ms both' }}
            >
              من وصفك بالعربية أو مخططك ثنائي الأبعاد إلى استوديو 3D فيزيائي متكامل بمقاسات السوق السعودي، مع مسح قطع الأثاث بالكاميرا (Scan-to-3D)، ورندرة واقعية 1:1، وجدول كميات فوري بالريال السعودي.
            </p>

            <div
              className="mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animation: 'rwaq-fade-up 0.9s var(--rwaq-ease) 240ms both' }}
            >
              <Link href="/studio" className="rwaq-cta">
                <span>ابدأ التصميم في الاستوديو 3D</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/studio2d"
                className="rwaq-sweep relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-pill border border-white/15 bg-[#141821] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-all hover:-translate-y-0.5 hover:border-[#E8C488]/60 hover:text-[#E8C488] sm:text-base"
              >
                <Grid2x2 className="h-4 w-4 text-[#E8C488]" aria-hidden="true" />
                <span>استوديو التوليد 2D</span>
              </Link>
            </div>

            <div
              className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
              style={{ animation: 'rwaq-fade-up 0.95s var(--rwaq-ease) 320ms both' }}
            >
              {[
                { val: '3,694+', label: 'قطعة أثاث محلية' },
                { val: '≥ 0.90m', label: 'ممرات SBC 201' },
                { val: 'Scan-to-3D', label: 'مسح بالكاميرا' },
                { val: '1:1 Depth', label: 'رندرة عصبية 8K' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rwaq-bevel rounded-xl border border-white/10 bg-[#141821]/90 px-3.5 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#E8C488]/40"
                >
                  <div dir="ltr" className="font-plex-mono text-sm font-bold text-[#E8C488]">
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#98A1B0]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Animated Pure CSS/SVG Architectural Blueprint + Floating BOQ Card */}
          <div
            className="lg:col-span-5"
            style={{ animation: 'rwaq-fade-up 1s var(--rwaq-ease) 200ms both' }}
          >
            <div className="rwaq-float rwaq-glass-deep rwaq-bevel relative overflow-hidden rounded-2xl p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
              {/* Laser Architectural Scan Beam */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-transparent via-[#E8C488]/15 to-transparent"
                style={{ animation: 'rwaq-scan 5.5s ease-in-out infinite' }}
              />

              {/* Mini Animated SVG Floorplan Strip */}
              <div className="mb-4 rounded-xl border border-white/10 bg-[#090B0F]/85 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#E8C488]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    مسح مخطط 6.2م × 4.8م — SBC 201 PASS
                  </span>
                  <span dir="ltr" className="font-plex-mono text-[10px] text-[#98A1B0]">
                    1.12m CLEARANCE
                  </span>
                </div>
                <svg viewBox="0 0 360 110" className="h-24 w-full" aria-hidden="true">
                  {/* Outer Architectural Walls (Animated Stroke Draw) */}
                  <rect
                    x="14"
                    y="10"
                    width="332"
                    height="90"
                    rx="4"
                    fill="none"
                    stroke="#E8C488"
                    strokeWidth="2"
                    strokeDasharray="860"
                    style={{ '--dash': '860', animation: 'rwaq-draw 2s ease-out forwards' } as React.CSSProperties}
                  />
                  {/* Sofa & Coffee Table */}
                  <rect x="34" y="24" width="110" height="28" rx="4" fill="rgba(232,196,136,0.14)" stroke="#E8C488" strokeOpacity="0.6" />
                  <rect x="58" y="64" width="62" height="22" rx="3" fill="rgba(255,255,255,0.06)" stroke="#98A1B0" strokeOpacity="0.45" />
                  {/* Armchair */}
                  <rect x="168" y="24" width="38" height="32" rx="4" fill="rgba(232,196,136,0.1)" stroke="#E8C488" strokeOpacity="0.5" />
                  {/* SBC Walkway Corridor Highlight */}
                  <rect x="224" y="18" width="108" height="74" rx="4" fill="rgba(16,185,129,0.08)" stroke="#34D399" strokeDasharray="4 4" />
                  <text x="278" y="59" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="monospace">
                    SBC ≥ 0.90m
                  </text>
                </svg>
              </div>

              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="block text-xs font-bold text-[#F5F7FA]">
                    نموذج حصر الكميات الفوري
                  </span>
                  <span className="text-[11px] text-[#98A1B0]">
                    صالة معيشة ومجلس — تسعير محلي مباشر
                  </span>
                </div>
                <span
                  dir="ltr"
                  className="rounded-sm bg-[#E8C488]/15 px-2.5 py-1 font-plex-mono text-[10px] font-semibold tracking-wider text-[#E8C488]"
                >
                  LIVE BOQ — SAR
                </span>
              </div>

              <ul className="mt-2 divide-y divide-white/10">
                {FURNISHINGS.slice(0, 4).map((piece) => (
                  <li key={piece.id} className="flex items-center justify-between gap-3 py-2">
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-[#F5F7FA]">
                        {piece.labelAr}
                      </span>
                      <span dir="ltr" className="block font-plex-mono text-[10px] text-[#98A1B0]">
                        {piece.supplier}
                      </span>
                    </span>
                    <span dir="ltr" className="font-plex-mono text-xs font-medium text-[#E8C488]">
                      {piece.price.toLocaleString('en-US')} SAR
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex items-baseline justify-between border-t border-[#E8C488]/30 pt-3">
                <span className="text-xs font-medium text-[#98A1B0]">الإجمالي التقديري (6 قطع)</span>
                <span dir="ltr" className="font-plex-mono text-2xl font-bold text-[#E8C488]">
                  {COST_TOTAL.toLocaleString('en-US')} <span className="text-xs">SAR</span>
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1015]/80 px-3 py-2">
                  <FileText className="h-4 w-4 shrink-0 text-[#E8C488]" aria-hidden="true" />
                  <span className="text-[11px] text-[#F5F7FA]">تقرير PDF وضريبة 15%</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0E1015]/80 px-3 py-2">
                  <Smartphone className="h-4 w-4 shrink-0 text-[#E8C488]" aria-hidden="true" />
                  <span className="text-[11px] text-[#F5F7FA]">معاينة AR في غرفتك</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step End-to-End Capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:py-20">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p dir="ltr" className="font-plex-mono text-[11px] tracking-[0.24em] text-[#E8C488]">
              END-TO-END WORKFLOW
            </p>
            <h2 className="mt-2 font-kufi text-2xl font-bold text-[#F5F7FA] sm:text-3xl">
              من الفكرة الأولية إلى التسليم التنفيذي
            </h2>
          </div>
          <Link
            href="/maarad"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C488] hover:underline"
          >
            <span>تصفح التصاميم الجاهزة في المعرض</span>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rwaq-bevel group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141821] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#E8C488]/50 hover:shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8C488]/15 text-[#E8C488] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span dir="ltr" className="font-plex-mono text-xs text-[#98A1B0]">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-kufi text-base font-bold text-[#F5F7FA]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#98A1B0]">{step.desc}</p>
                </div>

                <Link
                  href={step.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C488] transition-transform group-hover:-translate-x-1"
                >
                  <span>{step.linkLabel}</span>
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pro Designer Features Banner */}
      <section className="border-t border-white/10 bg-[#090B0F]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-12 sm:px-10 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#E8C488]">
              <Camera className="h-4 w-4" aria-hidden="true" />
              <span>ميزات المصمم المحترف</span>
            </div>
            <h2 className="font-kufi text-xl font-bold text-[#F5F7FA] sm:text-2xl">
              امسح أي قطعة أثاث بالكاميرا أو استورد تصاميمك الجاهزة (.glb)
            </h2>
            <p className="text-xs text-[#98A1B0] sm:text-sm">
              أضف منتجاتك الخاصة إلى مكتبتك السحابية، عدّل خاماتها وأبعادها، وشارك رابطاً تفاعلياً مع عميلك.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-300">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>أداء 60fps بدون ثقل WebGL</span>
            </div>
            <Link href="/studio" className="rwaq-cta !py-3 !px-6 !text-xs sm:!text-sm">
              ابدأ الآن مجاناً
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
