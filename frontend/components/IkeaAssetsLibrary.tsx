"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { IProductTemplate, IKEA_TEMPLATES } from '@/app/studio/config/catalogTemplates';
import { normalizeDimensionsMm } from '@/app/studio/config/pipeline';
import { resolveItem } from '@/app/studio/config/matching';
import { SceneItem } from '@/lib/useSceneStore';

interface IkeaAssetsLibraryProps {
  onClose: () => void;
  addSceneItem: (item: Omit<SceneItem, 'addedAt' | 'position' | 'rotation'> & { position?: [number, number, number], rotation?: [number, number, number] }) => void;
  isAssetsLoading: boolean;
  catalogAssets: IProductTemplate[];
}

export interface RawAsset {
  id: string;
  name?: string;
  brand?: string;
  category?: string;
  dimensions?: { width: number | string; height: number | string; depth: number | string; };
  model_url?: string;
  model_3d_url?: string;
  modelUrl?: string;
  price?: number | string;
  currency?: string;
  thumbnail_url?: string;
  thumbnailUrl?: string;
  image_url?: string;
  short_description?: string;
  link?: string;
  store_url?: string;
}

const FALLBACK_SVG_PLACEHOLDER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='225' viewBox='0 0 400 225'%3E%3Crect width='400' height='225' fill='%23ece8e1'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%238c8478' font-family='sans-serif' font-size='16'%3ERwaq%203D%20Asset%3C/text%3E%3C/svg%3E";

type LibraryTab = "catalog" | "custom" | "scan" | "import";

export function IkeaAssetsLibrary({ onClose, addSceneItem }: IkeaAssetsLibraryProps) {
  const [activeTab, setActiveTab] = useState<LibraryTab>("catalog");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [realAssets, setRealAssets] = useState<RawAsset[]>([]);
  const [customAssets, setCustomAssets] = useState<RawAsset[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const DEFAULT_MODEL_URL = "/assets/armchair_wood.glb";

  // Scan-to-3D state
  const [scanFile, setScanFile] = useState<File | null>(null);
  const [scanPreview, setScanPreview] = useState<string | null>(null);
  const [scanNameHint, setScanNameHint] = useState("");
  const [scanPrice, setScanPrice] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStatus, setScanStatus] = useState<string | null>(null);

  // Import GLB state
  const [glbFile, setGlbFile] = useState<File | null>(null);
  const [glbName, setGlbName] = useState("");
  const [glbCategory, setGlbCategory] = useState("sofas & armchairs");
  const [glbPrice, setGlbPrice] = useState("1500");
  const [isImporting, setIsImporting] = useState(false);

  const fetchCustomAssets = React.useCallback(async () => {
    try {
      const res = await fetch('/api/v1/assets/custom');
      if (res.ok) {
        const data = await res.json();
        setCustomAssets(Array.isArray(data?.items) ? data.items : []);
      }
    } catch (err) {
      console.error("Failed to fetch custom assets:", err);
    }
  }, []);

  React.useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const [catRes] = await Promise.all([
          fetch('/api/furniture'),
          fetchCustomAssets(),
        ]);
        if (catRes.ok) {
          const data = await catRes.json();
          setRealAssets(Array.isArray(data?.items) ? data.items : []);
        } else {
          console.error("Failed to fetch IKEA catalog");
          setError("فشل في جلب الكتالوج. يرجى المحاولة مرة أخرى.");
          setRealAssets([]);
        }
      } catch (err) {
        console.error("Error fetching catalog:", err);
        setError("حدث خطأ أثناء الاتصال بالخادم.");
        setRealAssets([]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCatalog();
  }, [fetchCustomAssets]);

  // Dynamic categories from data
  const categoryTranslations: Record<string, string> = {
    'bar furniture': 'أثاث البار',
    'beds': 'أسرة',
    'bookcases & shelving units': 'مكتبات ورفوف',
    'cabinets & cupboards': 'خزائن',
    'café furniture': 'أثاث المقاهي',
    'caf furniture': 'أثاث المقاهي',
    'chairs': 'كراسي',
    'chests of drawers & drawer units': 'أدراج',
    "children's furniture": 'أثاث أطفال',
    'nursery furniture': 'أثاث الرضع',
    'outdoor furniture': 'أثاث خارجي',
    'room dividers': 'فواصل غرف',
    'sideboards, buffets & console tables': 'بوفيهات وكونسول',
    'sofas & armchairs': 'كنب وكراسي بذراعين',
    'tables & desks': 'طاولات ومكاتب',
    'trolleys': 'عربات',
    'tv & media furniture': 'طاولات التلفزيون',
    'wardrobes': 'دواليب ملابس'
  };

  const categories = ['all', ...Array.from(new Set((Array.isArray(realAssets) ? realAssets : []).map(item => (item?.category || "").toLowerCase()))).filter(Boolean)];

  const getPlaceholderImage = (category: string) => {
    const cat = (category || "").toLowerCase();
    if (cat.includes("sofa") || cat.includes("seating") || cat.includes("chair") || cat.includes("armchair")) {
      return "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80";
    }
    if (cat.includes("table") || cat.includes("desk") || cat.includes("dining")) {
      return "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80";
    }
    if (cat.includes("bed") || cat.includes("bedroom")) {
      return "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80";
    }
    if (cat.includes("storage") || cat.includes("cabinet") || cat.includes("wardrobe") || cat.includes("drawer")) {
      return "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80";
    }
    return "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80";
  };

  const addAssetToScene = (item: RawAsset, index = 0) => {
    const safeId = item?.id || `fallback-id-${index}`;
    const imgSrc = item.thumbnail_url || item.image_url || item.thumbnailUrl || getPlaceholderImage(item.category || "");
    const normalizedDims = normalizeDimensionsMm(item?.dimensions);
    const storeUrl = item?.link || item?.store_url || undefined;

    const directModel = item?.model_url || item?.model_3d_url || item?.modelUrl;
    let resolvedModel = directModel || DEFAULT_MODEL_URL;
    let resolvedCategory = "seating";

    if (!directModel) {
      const match = resolveItem({
        instance_id: safeId,
        asset_id: (item?.category || item?.name || safeId).toLowerCase(),
        name: item?.name || "",
        economy: { sku: safeId }
      }, IKEA_TEMPLATES);

      if (match.kind === 'catalog' && match.asset.modelUrl) {
        resolvedModel = match.asset.modelUrl;
        resolvedCategory = match.asset.category;
      }
    }

    const rawCat = (item?.category || "").toLowerCase();
    if (directModel) {
      resolvedCategory = rawCat.includes("table") || rawCat.includes("desk") ? "tables"
        : rawCat.includes("light") || rawCat.includes("lamp") ? "lighting"
        : rawCat.includes("rug") || rawCat.includes("carpet") ? "rugs"
        : rawCat.includes("storage") || rawCat.includes("cabinet") || rawCat.includes("wardrobe") || rawCat.includes("drawer") || rawCat.includes("bed") || rawCat.includes("bookcase") ? "storage"
        : "seating";
    }

    addSceneItem({
      id: safeId,
      name: item?.name || "قطعة أثاث",
      brand: item?.brand || "Rwaq Studio",
      category: resolvedCategory as import('@/lib/useSceneStore').SceneItem["category"],
      price: Number(item.price) || 0,
      currency: 'SAR' as const,
      instanceId: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
      position: [0, 0, 0] as [number, number, number],
      rotation: [0, 0, 0] as [number, number, number],
      dimensions: normalizedDims,
      modelUrl: resolvedModel,
      thumbnailUrl: imgSrc,
      store_url: storeUrl
    });
    onClose();
  };

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanFile || isScanning) return;
    setIsScanning(true);
    setScanStatus("جاري تحليل الصورة بالذكاء الاصطناعي وتجهيز المجسم 3D...");
    try {
      const fd = new FormData();
      fd.append("image", scanFile);
      if (scanNameHint.trim()) fd.append("name_hint", scanNameHint.trim());
      if (scanPrice.trim()) fd.append("price", String(parseInt(scanPrice, 10) || 0));

      const res = await fetch('/api/v1/assets/scan-to-3d', { method: 'POST', body: fd });
      if (!res.ok) throw new Error("فشل مسح الصورة");
      const data = await res.json();
      await fetchCustomAssets();
      setScanFile(null);
      setScanPreview(null);
      setScanNameHint("");
      setScanPrice("");
      setScanStatus(null);
      if (data?.asset) {
        addAssetToScene(data.asset, 0);
      } else {
        setActiveTab("custom");
      }
    } catch (err) {
      console.error(err);
      setScanStatus("تعذر تحويل الصورة حالياً، يرجى المحاولة بصورة أوضح.");
    } finally {
      setIsScanning(false);
    }
  };

  const handleImportGlbSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!glbFile || isImporting) return;
    setIsImporting(true);
    try {
      const fd = new FormData();
      fd.append("model", glbFile);
      fd.append("name", glbName.trim() || glbFile.name.replace(/\.(glb|gltf)$/i, ""));
      fd.append("category", glbCategory);
      fd.append("price", String(parseInt(glbPrice, 10) || 1500));

      const res = await fetch('/api/v1/assets/import-glb', { method: 'POST', body: fd });
      if (!res.ok) throw new Error("فشل استيراد النموذج");
      const data = await res.json();
      await fetchCustomAssets();
      setGlbFile(null);
      setGlbName("");
      if (data?.asset) {
        addAssetToScene(data.asset, 0);
      } else {
        setActiveTab("custom");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-surface text-on-surface" dir="rtl">
      {/* Top Mode Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant bg-surface-container-low px-stack-lg py-3 shrink-0">
        {[
          { id: "catalog" as const, icon: "storefront", label: "كتالوج رواق المعتمد" },
          { id: "custom" as const, icon: "inventory_2", label: `مكتبتي المخصصة (${customAssets.length})` },
          { id: "scan" as const, icon: "document_scanner", label: "مسح صورة إلى 3D (Scan-to-3D)" },
          { id: "import" as const, icon: "upload_file", label: "استيراد نموذج (.glb)" },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
              activeTab === tab.id
                ? "bg-primary text-on-primary shadow-sm"
                : "bg-surface-container border border-outline-variant/60 text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span className="material-symbols-outlined text-[17px]">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {activeTab === "scan" && (
        <div className="grow overflow-y-auto p-stack-lg flex items-center justify-center">
          <form onSubmit={handleScanSubmit} className="w-full max-w-xl rounded-2xl border border-outline-variant bg-surface-container-low p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <span className="material-symbols-outlined text-[24px]">document_scanner</span>
              </div>
              <div>
                <h4 className="font-bold text-base text-on-surface">مسح قطعة أثاث بالكاميرا أو الصورة إلى 3D</h4>
                <p className="text-xs text-on-surface-variant">ارفع صورة أريكة، طاولة، أو تصميم جاهز ليحلل الذكاء أبعادها ويضيفها لمكتبتك والمشهد فوراً.</p>
              </div>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-outline-variant hover:border-primary/60 bg-surface-container/50 p-6 cursor-pointer transition-colors">
              {scanPreview ? (
                <img src={scanPreview} alt="Preview" className="max-h-44 rounded-xl object-contain" />
              ) : (
                <>
                  <span className="material-symbols-outlined text-4xl text-primary">add_a_photo</span>
                  <span className="text-xs font-bold text-on-surface">انقر لاختيار صورة أو التقاطها بالكاميرا</span>
                  <span className="text-[11px] text-on-surface-variant">PNG, JPG, WEBP</span>
                </>
              )}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setScanFile(f);
                  if (f) {
                    const r = new FileReader();
                    r.onloadend = () => setScanPreview(r.result as string);
                    r.readAsDataURL(f);
                  } else {
                    setScanPreview(null);
                  }
                }}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={scanNameHint}
                onChange={(e) => setScanNameHint(e.target.value)}
                placeholder="اسم القطعة (اختياري، مثلاً: كنب بيج)"
                className="rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-xs text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none"
              />
              <input
                type="number"
                value={scanPrice}
                onChange={(e) => setScanPrice(e.target.value)}
                placeholder="السعر التقديري ر.س (اختياري)"
                className="rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-xs text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>

            {scanStatus && (
              <p className="text-xs font-medium text-primary bg-primary/10 border border-primary/25 rounded-xl px-3.5 py-2">
                {scanStatus}
              </p>
            )}

            <button
              type="submit"
              disabled={!scanFile || isScanning}
              className="w-full rounded-xl bg-primary text-on-primary font-bold text-xs py-3 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className={`material-symbols-outlined text-[18px] ${isScanning ? "animate-spin" : ""}`}>
                {isScanning ? "sync" : "view_in_ar"}
              </span>
              <span>{isScanning ? "جاري التحويل إلى 3D..." : "تحويل وإضافة إلى الاستوديو 3D"}</span>
            </button>
          </form>
        </div>
      )}

      {activeTab === "import" && (
        <div className="grow overflow-y-auto p-stack-lg flex items-center justify-center">
          <form onSubmit={handleImportGlbSubmit} className="w-full max-w-xl rounded-2xl border border-outline-variant bg-surface-container-low p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <span className="material-symbols-outlined text-[24px]">upload_file</span>
              </div>
              <div>
                <h4 className="font-bold text-base text-on-surface">استيراد نموذج ثلاثي الأبعاد جاهز (.glb / .gltf)</h4>
                <p className="text-xs text-on-surface-variant">أضف تصاميمك الجاهزة إلى الاستوديو لتحريكها وتغيير خاماتها وحسابها في جدول الكميات.</p>
              </div>
            </div>

            <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-outline-variant hover:border-primary/60 bg-surface-container/50 p-6 cursor-pointer transition-colors">
              <span className="material-symbols-outlined text-4xl text-primary">deployed_code</span>
              <span className="text-xs font-bold text-on-surface">
                {glbFile ? glbFile.name : "اختر ملف .glb أو .gltf من جهازك"}
              </span>
              <input
                type="file"
                accept=".glb,.gltf"
                className="hidden"
                onChange={(e) => setGlbFile(e.target.files?.[0] || null)}
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={glbName}
                onChange={(e) => setGlbName(e.target.value)}
                placeholder="اسم النموذج"
                className="rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-xs text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none"
              />
              <select
                value={glbCategory}
                onChange={(e) => setGlbCategory(e.target.value)}
                className="rounded-xl border border-outline-variant bg-surface px-3 py-2.5 text-xs text-on-surface focus:border-primary focus:outline-none"
              >
                <option value="sofas & armchairs">كنب ومقاعد</option>
                <option value="tables & desks">طاولات ومكاتب</option>
                <option value="beds">أسرة</option>
                <option value="lighting">إضاءة</option>
                <option value="decor">ديكور</option>
              </select>
              <input
                type="number"
                value={glbPrice}
                onChange={(e) => setGlbPrice(e.target.value)}
                placeholder="السعر (ر.س)"
                className="rounded-xl border border-outline-variant bg-surface px-3.5 py-2.5 text-xs text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={!glbFile || isImporting}
              className="w-full rounded-xl bg-primary text-on-primary font-bold text-xs py-3 hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className={`material-symbols-outlined text-[18px] ${isImporting ? "animate-spin" : ""}`}>
                {isImporting ? "sync" : "add_circle"}
              </span>
              <span>{isImporting ? "جاري الرفع والحفظ..." : "استيراد وإضافة للمشهد"}</span>
            </button>
          </form>
        </div>
      )}

      {activeTab === "custom" && (
        <div className="grow overflow-y-auto p-stack-lg">
          {customAssets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center rounded-2xl border border-dashed border-outline-variant bg-surface-container-low/50">
              <span className="material-symbols-outlined text-5xl text-on-surface-variant/40 mb-3">inventory_2</span>
              <p className="text-sm font-bold text-on-surface mb-1">مكتبتك المخصصة فارغة حالياً</p>
              <p className="text-xs text-on-surface-variant mb-4">استخدم &quot;مسح صورة إلى 3D&quot; أو &quot;استيراد نموذج .glb&quot; لبناء مكتبتك الخاصة.</p>
              <button
                type="button"
                onClick={() => setActiveTab("scan")}
                className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-on-primary cursor-pointer"
              >
                ابدأ المسح الضوئي الآن
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {customAssets.map((item, index) => {
                const imgSrc = item.thumbnail_url || item.thumbnailUrl || getPlaceholderImage(item.category || "");
                return (
                  <div key={item.id || index} className="group bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden hover:border-primary/60 transition-all flex flex-col">
                    <div className="relative aspect-video bg-surface-container flex items-center justify-center overflow-hidden">
                      <Image
                        unoptimized
                        src={imgSrc}
                        alt={item.name || "Custom 3D"}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4 flex flex-col grow justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-sm text-on-surface line-clamp-1">{item.name}</h4>
                        <p className="text-[11px] text-on-surface-variant line-clamp-1">{item.brand}</p>
                        <p className="font-bold text-primary text-xs mt-1">{item.price ? `${item.price} SAR` : "0 SAR"}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addAssetToScene(item, index)}
                        className="w-full bg-primary/15 text-primary border border-primary/30 rounded-lg px-4 py-2 text-xs font-bold hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[17px]">add_circle</span>
                        إضافة للمشهد
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === "catalog" && (
        <>
          <div className="px-stack-lg pb-4 pt-4">
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute right-4 text-on-surface-variant">search</span>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-full py-2.5 pr-12 pl-4 font-body-md text-on-surface placeholder-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary/30"
                placeholder="ابحث عن الأثاث، الماركة، أو اللون..."
                type="text"
              />
            </div>
          </div>
          <div className="flex border-b border-outline-variant bg-surface-container-low px-stack-lg overflow-x-auto hide-scrollbar shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-3.5 text-xs font-bold whitespace-nowrap cursor-pointer ${activeCategory === cat ? "border-b-2 border-primary text-primary" : "text-on-surface-variant hover:text-on-surface"}`}
              >
                {cat === 'all' ? 'الكل' : categoryTranslations[cat] || cat}
              </button>
            ))}
          </div>
          <div className="grow overflow-y-auto p-stack-lg">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {isLoading && (
                <div className="col-span-full flex items-center justify-center py-8 text-on-surface-variant">
                  <span className="material-symbols-outlined animate-spin mr-2">autorenew</span>
                  <span className="font-body-md">جاري تحميل الكتالوج...</span>
                </div>
              )}
              {!isLoading && error && (
                <div className="col-span-full flex flex-col items-center justify-center py-8 text-error">
                  <span className="material-symbols-outlined text-4xl mb-2">error_outline</span>
                  <span className="font-body-md">{error}</span>
                </div>
              )}
              {!isLoading && !error && (Array.isArray(realAssets) ? realAssets : []).filter(item => {
                const cat = (item?.category || "").toLowerCase();
                if (activeCategory !== "all" && cat !== activeCategory) return false;

                const q = searchQuery.trim().toLowerCase();
                if (!q) return true;

                const translatedCat = (categoryTranslations[cat] || "").toLowerCase();
                return (
                  (item?.name || "").toLowerCase().includes(q) ||
                  cat.includes(q) ||
                  translatedCat.includes(q) ||
                  (item?.short_description || "").toLowerCase().includes(q) ||
                  (item?.brand || "").toLowerCase().includes(q) ||
                  (item?.id || "").toLowerCase().includes(q)
                );
              }).map((item, index) => {
                const safeId = item?.id || `fallback-id-${index}`;
                const imgSrc = item.thumbnail_url || item.image_url || item.thumbnailUrl || getPlaceholderImage(item.category || "");

                return (
                  <div key={`${safeId}-${index}`} className="group bg-surface-container-low border border-outline-variant rounded-xl overflow-hidden hover:border-primary/60 hover:shadow-lg transition-all flex flex-col">
                    <div className="relative aspect-video bg-surface-container flex items-center justify-center overflow-hidden">
                      <Image
                        unoptimized
                        src={imgSrc}
                        alt={(item?.name as string) || "Product"}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          if (e.currentTarget.src !== FALLBACK_SVG_PLACEHOLDER) {
                            e.currentTarget.src = FALLBACK_SVG_PLACEHOLDER;
                          }
                        }}
                      />
                    </div>
                    <div className="p-4 flex flex-col grow justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-sm text-on-surface line-clamp-1" title={item?.name || undefined}>{item?.name || "Unknown Product"}</h4>
                        <p className="text-[10px] text-on-surface-variant line-clamp-1" title={item?.short_description || undefined}>{item?.short_description || "IKEA"}</p>
                        <p className="font-bold text-primary text-xs mt-1">{item?.price ? `${item.price} SAR` : "0 SAR"}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addAssetToScene(item, index)}
                        className="w-full bg-primary/15 text-primary border border-primary/30 rounded-lg px-4 py-2 text-xs font-bold hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[17px]">add_circle</span>
                        إضافة للمشهد
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
