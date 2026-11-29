"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

interface Message {
  role: "user" | "ai";
  text: string;
  image_url?: string;
}

interface GeneratedImage {
  id: string;
  image_url: string;
  prompt_used: string;
  created_at: string;
}

const CURATED_INITIAL_DESIGNS: GeneratedImage[] = [
  {
    id: "init_1",
    image_url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    prompt_used: "مجلس ضيافة عربي معاصر، كنب مخمل كحلي، رخام وطاولات حجرية مع إضاءة دافئة 3000K",
    created_at: "تصميم مقترح",
  },
  {
    id: "init_2",
    image_url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    prompt_used: "صالة جلوس بطراز ياباندي هادئ، أخشاب بلوط طبيعية، نباتات زيتون داخلية ونوافذ واسعة",
    created_at: "تصميم مقترح",
  },
  {
    id: "init_3",
    image_url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    prompt_used: "جناح نوم ماستر فاخر بتدرجات البيج والرمادي الدافئ، إضاءة ليلية ناعمة وأرضيات باركيه",
    created_at: "تصميم مقترح",
  },
];

const GUIDED_STYLES = [
  { id: "Modern", label: "مودرن معاصر", icon: "weekend" },
  { id: "Japandi", label: "ياباندي هادئ", icon: "spa" },
  { id: "Minimalist", label: "تبسيطي دافئ", icon: "crop_square" },
  { id: "Mid-Century", label: "أندلسي / كلاسيك", icon: "account_balance" },
];

const downloadImage = (url: string, showToast: (msg: string) => void) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = `rwaq-design-${Date.now()}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("💾 جاري تنزيل الصورة...");
};

export default function Studio2D() {
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [naturalRenderMode, setNaturalRenderMode] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "مرحباً بك في استوديو رواق 2D. اختر الطراز أو صف مساحتك وسنحولها لتصوير واقعي جاهز للبناء ثلاثي الأبعاد." }
  ]);
  const [input, setInput] = useState("");
  const [roomType, setRoomType] = useState("Living Room");
  const [decorStyle, setDecorStyle] = useState("Modern");
  const [colorPalette, setColorPalette] = useState("Warm Neutrals");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>(CURATED_INITIAL_DESIGNS);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isGenerating) return;
    const userPrompt = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userPrompt }]);

    setIsGenerating(true);
    try {
      const res = await fetch("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userPrompt })
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: "ai", text: data.text }]);
      } else {
        setMessages(prev => [...prev, { role: "ai", text: "عذراً، لم أتمكن من الرد على رسالتك." }]);
      }
    } catch {
      setMessages(prev => [...prev, { role: "ai", text: "حدث خطأ في الاتصال بالخادم." }]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateImage = async () => {
    const baseText = input.trim() || "صمم مساحة معمارية فاخرة بإضاءة شمس طبيعية وخامات ترافنتين وخشب بلوط";
    const promptText = naturalRenderMode
      ? `${baseText} — تصوير معماري واقعي طبيعي 8K`
      : baseText;
    setInput("");

    const userMsg: Message = { role: "user", text: `توليد تصميم: ${baseText}` };
    if (uploadedImageUrl) userMsg.image_url = uploadedImageUrl;
    setMessages(prev => [...prev, userMsg]);

    setIsGenerating(true);
    showToast("🎨 جاري توليد التصور المعماري بذكاء رواق...");

    try {
      const payload = {
        prompt: promptText,
        base_image_url: uploadedImageUrl,
        settings: { roomType, decorStyle, colorPalette }
      };

      const apiBase = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${apiBase}/api/v1/studio/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        const newImg: GeneratedImage = {
          id: `img_${Date.now()}`,
          image_url: data.image_url,
          prompt_used: data.prompt_used || baseText,
          created_at: new Date().toLocaleTimeString("ar-SA")
        };

        setGeneratedImages(prev => [newImg, ...prev]);
        setMessages(prev => [...prev, {
          role: "ai",
          text: "اكتمل التوليد! تمت إضافة التصميم إلى المعرض ويمكنك نقله مباشرة إلى الاستوديو 3D.",
          image_url: data.image_url
        }]);
        setUploadedImageUrl(null);
        showToast("✅ اكتمل توليد التصميم بنجاح!");
      } else {
        showToast("❌ فشل توليد الصورة، يرجى المحاولة مرة أخرى.");
        setMessages(prev => [...prev, { role: "ai", text: "فشل توليد التصميم، يرجى التحقق من المدخلات." }]);
      }
    } catch {
      showToast("❌ تعذر الاتصال بالخادم.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast("⚠️ حجم الصورة يجب أن يكون أقل من 5 ميجابايت");
      return;
    }
    setIsUploading(true);
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImageUrl(reader.result as string);
      setIsUploading(false);
      showToast("📸 تم تحميل الصورة المرجعية بنجاح!");
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateVariations = (source: GeneratedImage) => {
    setInput(`توليد تعديلات وتفاصيل إضافية بناءً على: ${source.prompt_used}`);
    setSelectedImage(null);
    setIsPanelOpen(true);
    showToast("✏️ تم نقل الوصف إلى لوحة التوليد");
  };

  return (
    <div className="fixed top-[64px] left-0 right-0 md:right-[280px] bottom-0 bg-surface text-on-surface flex flex-col md:flex-row overflow-hidden" dir="rtl">
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-surface-container-high text-on-surface px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-primary/30">
          <span className="material-symbols-outlined text-primary">info</span>
          <span className="text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Collapsible AI Prompt & Guided Render Panel */}
      {isPanelOpen && (
        <aside className="w-full md:w-[390px] lg:w-[410px] bg-surface-container-low border-l border-outline-variant flex flex-col h-full shrink-0 shadow-2xl transition-all">
          <div className="p-4 border-b border-outline-variant bg-surface-container flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              <h2 className="font-bold text-sm text-on-surface">لوحة التوجيه والرندرة 2D</h2>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/studio"
                className="text-[11px] font-bold text-on-primary bg-primary hover:opacity-90 px-3 py-1.5 rounded-full flex items-center gap-1 transition-all"
              >
                <span>استوديو 3D</span>
                <span className="material-symbols-outlined text-sm">view_in_ar</span>
              </Link>
              <button
                type="button"
                onClick={() => setIsPanelOpen(false)}
                title="طي اللوحة لتكبير المعرض"
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Guided Style Chips + Room & Mood Controls */}
          <div className="p-3.5 bg-surface-container/40 border-b border-outline-variant space-y-3">
            <div className="grid grid-cols-2 gap-1.5">
              {GUIDED_STYLES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setDecorStyle(st.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-bold border transition-all cursor-pointer ${
                    decorStyle === st.id
                      ? "bg-primary/15 border-primary text-primary"
                      : "bg-surface-container border-outline-variant/60 text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  <span className="material-symbols-outlined text-[15px]">{st.icon}</span>
                  <span>{st.label}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-on-surface-variant">نوع الفراغ</label>
                <select
                  value={roomType}
                  onChange={e => setRoomType(e.target.value)}
                  className="bg-surface-container border border-outline-variant rounded-lg p-2 text-xs text-on-surface focus:ring-0 focus:border-primary"
                >
                  <option value="Living Room">غرفة جلوس / مجلس</option>
                  <option value="Bedroom">غرفة نوم ماستر</option>
                  <option value="Kitchen">مطبخ مفتوح</option>
                  <option value="Office">مكتب تنفيذي</option>
                  <option value="Dining Room">غرفة طعام</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-on-surface-variant">لوحة الألوان</label>
                <select
                  value={colorPalette}
                  onChange={e => setColorPalette(e.target.value)}
                  className="bg-surface-container border border-outline-variant rounded-lg p-2 text-xs text-on-surface focus:ring-0 focus:border-primary"
                >
                  <option value="Warm Neutrals">رملي ودافئ</option>
                  <option value="Earthy">ترابي وبلوط</option>
                  <option value="Bold Contrast">تباين فخم وذهب</option>
                  <option value="Cool Tones">رمادي هادئ</option>
                </select>
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl bg-surface-container/80 border border-outline-variant/60 px-3 py-2 cursor-pointer">
              <span className="text-[11px] font-bold text-on-surface">رندرة طبيعية واقعية (Natural Render 8K)</span>
              <input
                type="checkbox"
                checked={naturalRenderMode}
                onChange={(e) => setNaturalRenderMode(e.target.checked)}
                className="rounded border-outline-variant text-primary focus:ring-primary"
              />
            </label>
          </div>

          {/* Chat History */}
          <div className="grow overflow-y-auto p-4 flex flex-col gap-3">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[88%] rounded-2xl p-3 text-xs leading-relaxed flex flex-col gap-2 ${
                  msg.role === 'user'
                    ? 'bg-primary text-on-primary font-medium rounded-tr-none'
                    : 'bg-surface-container text-on-surface border border-outline-variant rounded-tl-none'
                }`}>
                  <span>{msg.text}</span>
                  {msg.image_url && (
                    <div
                      className="relative w-full h-40 cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() =>
                        setSelectedImage({
                          id: `img_${idx}`,
                          image_url: msg.image_url!,
                          prompt_used: msg.text,
                          created_at: "",
                        })
                      }
                    >
                      <Image src={msg.image_url} alt="Generated Preview" fill className="rounded-lg object-cover" unoptimized />
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="flex justify-start">
                <div className="bg-surface-container border border-outline-variant rounded-2xl rounded-tl-none p-3 text-xs text-on-surface-variant flex gap-2 items-center">
                  <span className="material-symbols-outlined text-primary animate-spin text-base">sync</span>
                  <span>جاري التوليد المعماري...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-3.5 border-t border-outline-variant bg-surface-container-low">
            {uploadedImageUrl && (
              <div className="mb-2 flex items-center justify-between bg-surface-container p-2 rounded-xl border border-outline-variant">
                <div className="flex items-center gap-2">
                  <Image src={uploadedImageUrl} alt="Uploaded base" width={36} height={36} className="w-9 h-9 object-cover rounded-lg" unoptimized />
                  <span className="text-[11px] text-primary font-bold">صورة مرجعية جاهزة للتعديل</span>
                </div>
                <button onClick={() => setUploadedImageUrl(null)} className="material-symbols-outlined text-error text-sm p-1 rounded-full cursor-pointer">
                  close
                </button>
              </div>
            )}

            <div className="flex gap-1.5 overflow-x-auto pb-2.5 scrollbar-none">
              {[
                "أضف إضاءة شمس دافئة",
                "نباتات زيتون داخلية",
                "خشب بلوط طبيعي",
                "مجلس عربي فخم"
              ].map((sug, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(sug)}
                  className="bg-surface-container hover:bg-surface-container-high border border-outline-variant/60 text-on-surface-variant hover:text-on-surface text-[11px] px-2.5 py-1 rounded-full shrink-0 transition-colors cursor-pointer"
                >
                  {sug}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex bg-surface-container rounded-xl overflow-hidden border border-outline-variant focus-within:border-primary p-1">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  className={`material-symbols-outlined p-2 hover:bg-surface-container-high rounded-full transition-colors cursor-pointer ${uploadedImageUrl ? 'text-primary' : 'text-on-surface-variant'}`}
                  title="رفع صورة مرجعية (Img2Img)"
                >
                  image
                </button>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && handleGenerateImage()}
                  placeholder="صف الغرفة أو اكتب تعديلك..."
                  className="grow bg-transparent border-none focus:ring-0 text-xs text-on-surface placeholder-on-surface-variant py-2 px-2"
                  dir="rtl"
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isGenerating}
                  className="flex-1 bg-surface-container hover:bg-surface-container-high border border-outline-variant text-on-surface font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer disabled:opacity-50"
                >
                  استشارة المساعد
                </button>
                <button
                  onClick={handleGenerateImage}
                  disabled={isGenerating}
                  className="flex-1 bg-primary hover:opacity-90 text-on-primary font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-50"
                >
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                  توليد تصميم 2D
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Visual Canvas Gallery */}
      <div className="flex-1 min-w-0 bg-surface p-4 sm:p-6 lg:p-8 overflow-y-auto flex flex-col">
        <div className="mb-6 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            {!isPanelOpen && (
              <button
                type="button"
                onClick={() => setIsPanelOpen(true)}
                className="flex items-center gap-2 rounded-xl bg-primary text-on-primary px-3.5 py-2 text-xs font-bold shadow-sm hover:opacity-90 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span>فتح لوحة التوجيه والبرومبت</span>
              </button>
            )}
            <div>
              <h2 className="text-xl font-black text-on-surface">معرض التصاميم المولدة 2D</h2>
              <p className="text-on-surface-variant text-xs mt-0.5">انقر على أي تصميم للمعاينة أو تحويله مباشرة إلى غرفة 3D تفاعلية.</p>
            </div>
          </div>

          <span className="bg-primary/15 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-bold shrink-0">
            عدد التصاميم: {generatedImages.length}
          </span>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-5">
          {generatedImages.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="group bg-surface-container-low rounded-2xl overflow-hidden border border-outline-variant hover:border-primary/60 shadow-xs hover:shadow-2xl transition-all duration-300 cursor-pointer relative flex flex-col"
            >
              <div className="relative aspect-4/3 w-full overflow-hidden bg-surface-container">
                <Image src={img.image_url} alt="Generated interior" fill className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500" unoptimized />
                <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5">
                  <button
                    onClick={(e) => { e.stopPropagation(); downloadImage(img.image_url, showToast); }}
                    className="bg-surface-container-high hover:bg-surface p-2.5 rounded-full text-on-surface shadow-lg transition-transform hover:scale-110 cursor-pointer"
                    title="تحميل الصورة"
                  >
                    <span className="material-symbols-outlined text-[18px]">download</span>
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleGenerateVariations(img); }}
                    className="bg-surface-container-high hover:bg-primary hover:text-on-primary p-2.5 rounded-full text-primary shadow-lg transition-transform hover:scale-110 cursor-pointer"
                    title="توليد تعديلات"
                  >
                    <span className="material-symbols-outlined text-[18px]">brush</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.location.href = `/studio?prompt=${encodeURIComponent(img.prompt_used)}&image=${encodeURIComponent(img.image_url)}&auto=true`;
                    }}
                    className="bg-primary hover:opacity-90 text-on-primary p-2.5 rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
                    title="تحويل وبناء في الاستوديو 3D"
                  >
                    <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                  </button>
                </div>
              </div>
              <div className="p-4 flex flex-col justify-between grow">
                <p className="text-on-surface text-xs font-bold line-clamp-2 leading-relaxed" dir="rtl">
                  {img.prompt_used}
                </p>
                <div className="mt-3 pt-2.5 border-t border-outline-variant flex justify-between items-center text-[10px] text-on-surface-variant font-medium">
                  <span>{img.created_at}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.location.href = `/studio?prompt=${encodeURIComponent(img.prompt_used)}&image=${encodeURIComponent(img.image_url)}&auto=true`;
                    }}
                    className="text-on-primary bg-primary hover:opacity-90 px-3 py-1 rounded-lg font-bold flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[13px]">view_in_ar</span>
                    بناء 3D
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Detail Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-surface-container-low rounded-3xl overflow-hidden shadow-2xl max-w-3xl w-full flex flex-col border border-outline-variant">
            <div className="relative bg-surface-dim flex justify-center items-center">
              <div className="relative w-full h-[58vh]">
                <Image src={selectedImage.image_url} alt="Generated interior high res" fill className="object-contain" unoptimized />
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 left-4 bg-surface/85 hover:bg-surface text-on-surface w-10 h-10 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="p-5 text-right border-t border-outline-variant">
              <h4 className="font-bold text-on-surface text-xs mb-1.5 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-base">description</span>
                الوصف المعماري
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed" dir="rtl">
                {selectedImage.prompt_used}
              </p>
            </div>

            <div className="p-4 bg-surface-container border-t border-outline-variant flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    window.location.href = `/studio?prompt=${encodeURIComponent(selectedImage.prompt_used)}&image=${encodeURIComponent(selectedImage.image_url)}&auto=true`;
                  }}
                  className="bg-primary hover:opacity-90 text-on-primary font-bold text-xs px-5 py-3 rounded-xl transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base">view_in_ar</span>
                  تحويل وبناء في الاستوديو 3D
                </button>
                <button
                  onClick={() => handleGenerateVariations(selectedImage)}
                  className="bg-surface-container-high hover:bg-surface text-on-surface border border-outline-variant font-bold text-xs px-4 py-3 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm text-primary">brush</span>
                  توليد تعديلات
                </button>
              </div>
              <button
                onClick={() => downloadImage(selectedImage.image_url, showToast)}
                className="bg-surface-container-high hover:bg-surface text-on-surface border border-outline-variant font-bold text-xs px-4 py-3 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                تحميل الصورة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
