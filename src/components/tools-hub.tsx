import { localeHref } from "@/lib/locale-path";
import { TOOLS, TOOL_GROUPS, toolPath, toolsPath } from "@/lib/tools";
import { homePath } from "@/lib/locale-path";
import { articlesPath } from "@/data/articles";
import { faqPath } from "@/lib/faq";
import { SocialIcons, ProfileLinks } from "@/components/site-header";
import type { Lang } from "@/lib/i18n";
import "./nibras-home.css";

type L = Record<Lang, string>;

const UI = {
  title: { az: "Alətlər", en: "Tools", tr: "Araçlar", ar: "الأدوات", ru: "Инструменты" },
  lead: {
    az: "Nibras Code-un pulsuz onlayn alətləri — hamısı brauzerdə işləyir, qeydiyyat tələb olunmur.",
    en: "Free online tools from Nibras Code — all run in your browser, no sign-up needed.",
    tr: "Nibras Code'un ücretsiz çevrimiçi araçları — hepsi tarayıcıda çalışır, kayıt gerekmez.",
    ar: "أدوات Nibras Code المجانية على الإنترنت — تعمل كلها في المتصفح ولا تتطلب تسجيلاً.",
    ru: "Бесплатные онлайн-инструменты Nibras Code — все работают в браузере, без регистрации.",
  },
  open: { az: "Aç", en: "Open", tr: "Aç", ar: "افتح", ru: "Открыть" },
  main: { az: "Əsas alətlər", en: "Main tools", tr: "Ana araçlar", ar: "الأدوات الرئيسية", ru: "Основные инструменты" },
  code: { az: "Kod və mətn alətləri", en: "Code & text tools", tr: "Kod ve metin araçları", ar: "أدوات الكود والنص", ru: "Инструменты кода и текста" },
  home: { az: "Ana səhifə", en: "Home", tr: "Ana sayfa", ar: "الرئيسية", ru: "Главная" },
  apps: { az: "Tətbiqlər", en: "Apps", tr: "Uygulamalar", ar: "التطبيقات", ru: "Приложения" },
  articles: { az: "Məqalələr", en: "Articles", tr: "Makaleler", ar: "المقالات", ru: "Статьи" },
  faq: { az: "Suallar", en: "FAQ", tr: "Sorular", ar: "الأسئلة", ru: "Вопросы" },
} satisfies Record<string, L>;

type IconName = "pdf" | "qr" | "image" | "erase" | "video" | "audio" | "voice" | "ai" | "studio" | "xray" | "schema" | "code" | "calc" | "planner" | "zip" | "doctor" | "file" | "phone" | "apk" | "learn" | "workspace" | "builder" | "mirror" | "logic" | "text" | "flow" | "seo" | "keys" | "error";

const PATHS: Record<IconName, string> = {
  pdf: "M6 2.5h8l4 4V21a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 21zM14 2.5v4h4M8.5 13h7M8.5 16.5h5",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM17.5 14H20M14 20h1",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9a1.2 1.2 0 1 0 0-.01",
  erase: "M4 16.5 13.5 7a2 2 0 0 1 2.8 0l2.7 2.7a2 2 0 0 1 0 2.8L13.5 18H8zM9.5 11l5.5 5.5M13 20.5h7",
  video: "M3.5 6.5A1.5 1.5 0 0 1 5 5h9a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 14 19H5a1.5 1.5 0 0 1-1.5-1.5zM15.5 10l5-3v10l-5-3",
  audio: "M12 3.5a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.5a3 3 0 0 0-3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3",
  voice: "M4 10v4M7.5 7v10M11 4.5v15M14.5 8v8M18 6v12M21 10.5v3",
  ai: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z",
  studio: "M4 4.5h16v15H4zM4 8.5h16M9 12l-2 2 2 2M15 12l2 2-2 2",
  xray: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
  schema: "M4 4h7v5H4zM13 15h7v5h-7zM4 15h7v5H4zM7.5 9v3M7.5 12h9M16.5 12v3M7.5 12v3",
  code: "M9 7l-5 5 5 5M15 7l5 5-5 5",
  calc: "M6 3h12v18H6zM8.5 6.5h7v3h-7zM9 13h.01M12 13h.01M15 13h.01M9 16.5h.01M12 16.5h.01M15 16.5h.01",
  planner: "M4 5h16v15H4zM4 9.5h16M8 3v4M16 3v4M8 13h3M13 13h3M8 16.5h3",
  zip: "M6 3h12v18H6zM11 3v2h2V3M11 7h2M11 9v2h2V9M11 13h2M10 16h4v3h-4z",
  doctor: "M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6zM8.5 12h2l1-2.5 1.5 5 1-2.5h1.5",
  file: "M6 2.5h8l4 4V21a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 21zM14 2.5v4h4M9.5 14.5l2 2 3.5-4",
  phone: "M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM10.5 18.5h3",
  apk: "M12 3v11M7.5 9.5 12 14l4.5-4.5M5 17v2.5h14V17",
  learn: "M12 5.5C10 4 7.5 3.8 4 4.5v14c3.5-.7 6-.5 8 1 2-1.5 4.5-1.7 8-1V4.5c-3.5-.7-6-.5-8 1zM12 5.5v14",
  workspace: "M3.5 5h17v14h-17zM3.5 9h17M9 9v10",
  builder: "M4 4h16v16H4zM4 8h16M7 12h5v5H7zM14.5 12H17M14.5 15H17",
  mirror: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9S9.5 5.5 12 3z",
  logic: "M4 7h5M4 17h5M9 7c4 0 2 5 6 5M9 17c4 0 2-5 6-5M15 12h5M17.5 9.5 20 12l-2.5 2.5",
  text: "M5 6V4.5h14V6M12 4.5v15M9 19.5h6",
  flow: "M5 5h5v5H5zM14 14h5v5h-5zM10 7.5h4a2.5 2.5 0 0 1 2.5 2.5V14",
  seo: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 20 20M8 11l2 2 3.5-3.5",
  keys: "M4 7h16v10H4zM7 10h.01M10 10h.01M13 10h.01M16 10h.01M7.5 14h9",
  error: "M12 3.5 21 20H3zM12 9.5v5M12 17h.01",
};

type Tool = { path: string; icon: IconName; fixed?: boolean; name: L; desc: L };

const l = (az: string, en: string, tr: string, ar: string, ru: string): L => ({ az, en, tr, ar, ru });

/** Real tool pages that exist on the site (each path returns 200). */
const MAIN: Tool[] = [
  { path: "/pdf", icon: "pdf", name: l("PDF alətləri", "PDF tools", "PDF araçları", "أدوات PDF", "PDF-инструменты"), desc: l("Birləşdir, böl, sıx, imzala, OCR", "Merge, split, compress, sign, OCR", "Birleştir, böl, sıkıştır, imzala, OCR", "دمج وتقسيم وضغط وتوقيع وOCR", "Объединение, сжатие, подпись, OCR") },
  { path: "/qr", icon: "qr", name: l("QR kod generatoru", "QR code generator", "QR kod oluşturucu", "مولّد رموز QR", "Генератор QR-кодов"), desc: l("Link, Wi-Fi, vizit kartı, oxuma", "Links, Wi-Fi, contact cards, scanning", "Bağlantı, Wi-Fi, kartvizit, okuma", "روابط وWi-Fi وبطاقات ومسح", "Ссылки, Wi-Fi, визитки, сканирование") },
  { path: "/image", icon: "image", name: l("Şəkil alətləri", "Image tools", "Görsel araçları", "أدوات الصور", "Инструменты изображений"), desc: l("Sıx, ölçü dəyiş, çevir, kəs", "Compress, resize, convert, crop", "Sıkıştır, boyutlandır, dönüştür, kırp", "ضغط وتغيير الحجم والتحويل والقص", "Сжатие, размер, конвертация, обрезка") },
  { path: "/erase", icon: "erase", name: l("Şəkil fonunu sil", "Remove image background", "Görsel arka planını sil", "إزالة خلفية الصورة", "Удалить фон изображения"), desc: l("Fon silmə cihazda işləyir", "Background removal on your device", "Arka plan silme cihazında çalışır", "إزالة الخلفية على جهازك", "Удаление фона на устройстве") },
  { path: "/video", icon: "video", name: l("Video alətləri", "Video tools", "Video araçları", "أدوات الفيديو", "Видеоинструменты"), desc: l("Kəs, sıx, çevir, birləşdir", "Trim, compress, convert, merge", "Kes, sıkıştır, dönüştür, birleştir", "قص وضغط وتحويل ودمج", "Обрезка, сжатие, конвертация, склейка") },
  { path: "/audio", icon: "audio", name: l("Səs yazıcı və redaktor", "Audio recorder & editor", "Ses kaydedici ve düzenleyici", "مسجّل ومحرر الصوت", "Запись и редактор звука"), desc: l("Səs yaz, kəs və saxla", "Record, trim and save audio", "Ses kaydet, kes ve kaydet", "سجّل الصوت واقصصه واحفظه", "Запись, обрезка и сохранение звука") },
  { path: "/voice", icon: "voice", name: l("Səsdən mətnə", "Speech to text", "Sesten metne", "تحويل الصوت إلى نص", "Речь в текст"), desc: l("Danışığı mətnə çevir", "Turn speech into text", "Konuşmayı metne dönüştür", "حوّل الكلام إلى نص", "Преобразование речи в текст") },
  { path: "/ai", icon: "ai", fixed: true, name: l("Nibras AI", "Nibras AI", "Nibras AI", "Nibras AI", "Nibras AI"), desc: l("Sual, kod və şəkil köməkçisi", "Assistant for questions, code and images", "Soru, kod ve görsel asistanı", "مساعد للأسئلة والكود والصور", "Помощник для вопросов, кода и фото") },
  { path: "/studio", icon: "studio", name: l("Developer Studio", "Developer Studio", "Developer Studio", "Developer Studio", "Developer Studio"), desc: l("Brauzerdə kod redaktoru və önizləmə", "Code editor with live preview in the browser", "Tarayıcıda kod editörü ve önizleme", "محرر كود مع معاينة في المتصفح", "Редактор кода с предпросмотром") },
  { path: "/rust", icon: "code", name: l("Rust Bilik Bazası", "Rust Knowledge Base", "Rust Bilgi Bankası", "قاعدة معرفة Rust", "База знаний Rust"), desc: l("58 məqalə, 58 Cargo əmri, xəta bazası, Playground", "58 articles, 58 Cargo commands, errors, Playground", "58 makale, 58 Cargo komutu, hatalar, Playground", "58 مقالاً و58 أمر Cargo وأخطاء المترجم وPlayground", "58 статей, 58 команд Cargo, ошибки, Playground") },
  { path: "/xray", icon: "xray", name: l("Nibras X-Ray", "Nibras X-Ray", "Nibras X-Ray", "Nibras X-Ray", "Nibras X-Ray"), desc: l("Kod analizi və arxitektura xəritəsi", "Code analysis and architecture map", "Kod analizi ve mimari haritası", "تحليل الكود وخريطة البنية", "Анализ кода и карта архитектуры") },
  { path: "/workspace", icon: "workspace", name: l("Workspace", "Workspace", "Workspace", "Workspace", "Workspace"), desc: l("PDF, sənəd, suallar və kod bir yerdə", "PDF, documents, questions and code together", "PDF, belge, sorular ve kod bir arada", "PDF والمستندات والأسئلة والكود معًا", "PDF, документы, вопросы и код вместе") },
  { path: "/builder", icon: "builder", name: l("Nibras Builder", "Nibras Builder", "Nibras Builder", "Nibras Builder", "Nibras Builder"), desc: l("Kod yazmadan sadə sayt hazırla", "Build a simple site without code", "Kod yazmadan basit site yap", "أنشئ موقعًا بسيطًا بلا كود", "Простой сайт без кода") },
  { path: "/schema", icon: "schema", name: l("Schema dizayneri", "Schema designer", "Şema tasarımcısı", "مصمم المخططات", "Дизайнер схем БД"), desc: l("Verilənlər bazası sxemi, SQL ixracı", "Database schema design, SQL export", "Veritabanı şeması, SQL dışa aktarma", "تصميم مخطط قاعدة البيانات وتصدير SQL", "Схема базы данных, экспорт SQL") },
  { path: "/planner", icon: "planner", name: l("Nibras Planner", "Nibras Planner", "Nibras Planner", "Nibras Planner", "Nibras Planner"), desc: l("Tikinti material hesablayıcısı", "Construction material calculator", "İnşaat malzemesi hesaplayıcı", "حاسبة مواد البناء", "Калькулятор стройматериалов") },
  { path: "/calc", icon: "calc", name: l("ProCalc kalkulyator", "ProCalc calculator", "ProCalc hesap makinesi", "آلة حاسبة ProCalc", "Калькулятор ProCalc"), desc: l("Çoxfunksiyalı kalkulyator", "Multi-function calculator", "Çok işlevli hesap makinesi", "آلة حاسبة متعددة الوظائف", "Многофункциональный калькулятор") },
  { path: "/faiz", icon: "calc", name: l("Faiz hesabla", "Percentage calculator", "Yüzde hesapla", "حساب النسبة المئوية", "Калькулятор процентов"), desc: l("Faiz və endirim hesabları", "Percentages and discounts", "Yüzde ve indirim hesapları", "النسب المئوية والخصومات", "Проценты и скидки") },
  { path: "/zip", icon: "zip", name: l("ZIP sıx və aç", "ZIP compress & open", "ZIP sıkıştır ve aç", "ضغط وفتح ZIP", "ZIP: сжать и открыть"), desc: l("Arxiv yarat və aç, brauzerdə", "Create and open archives in the browser", "Tarayıcıda arşiv oluştur ve aç", "أنشئ الأرشيفات وافتحها في المتصفح", "Создание и открытие архивов в браузере") },
  { path: "/soz-sayi", icon: "text", name: l("Söz sayı", "Word count", "Kelime sayısı", "عدد الكلمات", "Подсчёт слов"), desc: l("Söz, simvol və oxu vaxtı", "Words, characters and reading time", "Kelime, karakter ve okuma süresi", "الكلمات والأحرف ووقت القراءة", "Слова, символы и время чтения") },
  { path: "/doctor", icon: "doctor", name: l("Site Doctor", "Site Doctor", "Site Doctor", "Site Doctor", "Site Doctor"), desc: l("Saytın texniki yoxlanışı", "Technical website check", "Sitenin teknik kontrolü", "فحص تقني للموقع", "Техническая проверка сайта") },
  { path: "/seo", icon: "seo", name: l("SEO Check", "SEO Check", "SEO Check", "SEO Check", "SEO Check"), desc: l("Bir səhifənin SEO yoxlanışı", "SEO check for one page", "Bir sayfanın SEO kontrolü", "فحص SEO لصفحة واحدة", "SEO-проверка одной страницы") },
  { path: "/filecheck", icon: "file", name: l("File Check", "File Check", "File Check", "File Check", "File Check"), desc: l("Faylın əsl tipi, SHA-256, müqayisə", "Real file type, SHA-256, compare", "Dosyanın gerçek türü, SHA-256, karşılaştırma", "نوع الملف الحقيقي وSHA-256 والمقارنة", "Реальный тип файла, SHA-256, сравнение") },
  { path: "/mirror", icon: "mirror", name: l("Site Mirror", "Site Mirror", "Site Mirror", "Site Mirror", "Site Mirror"), desc: l("Sitemap-dən saytın vizual xəritəsi", "Visual site map from a sitemap", "Sitemap'ten sitenin görsel haritası", "خريطة مرئية للموقع من sitemap", "Визуальная карта сайта из sitemap") },
  { path: "/error-help", icon: "error", name: l("Error Help", "Error Help", "Error Help", "Error Help", "Error Help"), desc: l("Xəta mesajını başa düş", "Understand an error message", "Hata mesajını anla", "افهم رسالة الخطأ", "Понять сообщение об ошибке") },
  { path: "/shortcuts", icon: "keys", name: l("Shortcuts", "Shortcuts", "Shortcuts", "Shortcuts", "Shortcuts"), desc: l("VS Code, Chrome, Windows qısayolları", "VS Code, Chrome, Windows shortcuts", "VS Code, Chrome, Windows kısayolları", "اختصارات VS Code وChrome وWindows", "Горячие клавиши VS Code, Chrome, Windows") },
  { path: "/learn", icon: "learn", name: l("Nibras Learn", "Nibras Learn", "Nibras Learn", "Nibras Learn", "Nibras Learn"), desc: l("PDF-dən test və yaddaş kartları", "Quizzes and flashcards from PDFs", "PDF'ten test ve bilgi kartları", "اختبارات وبطاقات من ملفات PDF", "Тесты и карточки из PDF") },
  { path: "/learn/logic", icon: "logic", name: l("Logic Lab", "Logic Lab", "Logic Lab", "Logic Lab", "Logic Lab"), desc: l("Məntiq qapıları simulyatoru", "Logic gate simulator", "Mantık kapıları simülatörü", "محاكي البوابات المنطقية", "Симулятор логических вентилей") },
  { path: "/flow", icon: "flow", name: l("Nibras Flow", "Nibras Flow", "Nibras Flow", "Nibras Flow", "Nibras Flow"), desc: l("İdeyadan plana", "From idea to plan", "Fikirden plana", "من الفكرة إلى الخطة", "От идеи к плану") },
  { path: "/telefon", icon: "phone", name: l("Telefon yoxlaması", "Phone check", "Telefon kontrolü", "فحص الهاتف", "Проверка телефона"), desc: l("Ekran, sensor, kamera, batareya", "Screen, touch, camera, battery", "Ekran, dokunmatik, kamera, pil", "الشاشة واللمس والكاميرا والبطارية", "Экран, сенсор, камера, батарея") },
  { path: "/paket", icon: "apk", name: l("Paket adı yoxlama", "APK package check", "Paket adı kontrolü", "فحص اسم الحزمة", "Проверка имени пакета"), desc: l("APK-nın paket adı və versiyası", "Package name and version of an APK", "APK'nın paket adı ve sürümü", "اسم حزمة APK وإصداره", "Имя пакета и версия APK") },
  { path: "/wifi", icon: "qr", name: l("Wi-Fi QR", "Wi-Fi QR", "Wi-Fi QR", "Wi-Fi QR", "Wi-Fi QR"), desc: l("Şəbəkəyə qoşulmaq üçün QR", "QR code to join a network", "Ağa bağlanmak için QR", "رمز QR للانضمام إلى شبكة", "QR-код для подключения к сети") },
  { path: "/vcard", icon: "qr", name: l("Vizit kartı QR", "Contact card QR", "Kartvizit QR", "رمز QR لبطاقة الاتصال", "QR-код визитки"), desc: l("Əlaqə məlumatı üçün vCard QR", "vCard QR code with contact details", "İletişim bilgileri için vCard QR", "رمز vCard QR لبيانات الاتصال", "vCard QR-код с контактами") },
  { path: "/hicri", icon: "planner", name: l("Hicri ↔ Miladi tarix çevirici", "Hijri ↔ Gregorian date converter", "Hicri ↔ Miladi tarih çevirici", "محوّل التاريخ الهجري والميلادي", "Конвертер дат хиджры и григорианского"), desc: l("Bu günün Hicri tarixi, iki tərəfli çevirmə", "Today's Hijri date, convert both ways", "Bugünün Hicri tarihi, iki yönlü çevirme", "تاريخ اليوم الهجري والتحويل في الاتجاهين", "Сегодняшняя дата хиджры, перевод в обе стороны") },
  { path: "/teshkil", icon: "text", name: l("Ərəb hərəkələrini sil", "Arabic tashkeel remover", "Arapça hareke silici", "إزالة التشكيل من النص", "Удаление арабских огласовок"), desc: l("Hərəkə və tətvili sil, mətni analiz et", "Strip diacritics and tatweel, analyze text", "Hareke ve tatvili sil, metni analiz et", "حذف الحركات والتطويل وتحليل النص", "Убрать огласовки и татвиль, анализ текста") },
];

const HUB_LINKS: { title: L; links: { path: string; label: L }[] } = {
  title: l("PDF alətləri: sıxışdırmaq, birləşdirmək, kəsmək", "PDF tools: compress, merge, crop", "PDF araçları: sıkıştırma, birleştirme, kırpma", "أدوات PDF: الضغط والدمج والقص", "PDF-инструменты: сжать, объединить, обрезать"),
  links: [
    { path: "/pdf/compress", label: l("PDF sıxışdırmaq", "Compress PDF", "PDF sıkıştırma", "ضغط PDF", "Сжать PDF") },
    { path: "/pdf/merge", label: l("PDF birləşdirmək", "Merge PDF", "PDF birleştirme", "دمج PDF", "Объединить PDF") },
    { path: "/pdf/crop", label: l("PDF kəsmək", "Crop PDF", "PDF kırpma", "قص PDF", "Обрезать PDF") },
    { path: "/pdf/split", label: l("PDF bölmək", "Split PDF", "PDF bölme", "تقسيم PDF", "Разделить PDF") },
    { path: "/resurslar/pdf-sixisdirmak", label: l("PDF faylını necə sıxışdırmaq olar?", "How to compress a PDF", "PDF nasıl sıkıştırılır?", "كيف تضغط ملف PDF؟", "Как сжать PDF") },
    { path: "/resurslar/pdf-birlesdirmek", label: l("PDF fayllarını necə birləşdirmək olar?", "How to merge PDF files", "PDF dosyaları nasıl birleştirilir?", "كيف تدمج ملفات PDF؟", "Как объединить PDF") },
    { path: "/articles/oflayn-pdf-redakte-birlesdirme-kesme", label: l("Oflayn PDF redaktəsi, birləşdirmə və kəsmə", "Offline PDF editing, merging and cropping", "Çevrimdışı PDF düzenleme, birleştirme ve kırpma", "تحرير PDF ودمجه وقصّه دون إنترنت", "Офлайн-редактирование, объединение и обрезка PDF") },
  ],
};

const RU_GUIDE: Record<string, string> = { "/resurslar/pdf-sixisdirmak": "/ru/resources/szhat-pdf", "/resurslar/pdf-birlesdirmek": "/ru/resources/obedinit-pdf" };

function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

function Card({ href, icon, name, desc, open }: { href: string; icon: IconName; name: string; desc: string; open: string }) {
  return (
    <div className="nch-app nch-tool">
      <a className="nch-app-main" href={href}>
        <span className="nch-tool-icon"><Icon name={icon} /></span>
        <span className="nch-app-text">
          <b dir="auto">{name}</b>
          <small dir="auto">{desc}</small>
        </span>
      </a>
      <a className="nch-open" href={href} aria-label={name + " — " + open}>{open}</a>
    </div>
  );
}

export function ToolsHub({ lang }: { lang: Lang }) {
  const t = (k: keyof typeof UI) => UI[k][lang] ?? UI[k].en;
  const open = t("open");
  const codeTools = TOOL_GROUPS.flatMap((g) => g.ids.map((id) => ({ id, group: g.title[lang] })));
  const seen = new Set<string>();
  return (
    <div className="nch nch-page nch-tools-page" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <div className="nch-ambient" aria-hidden="true" />
      <div className="nch-shell">
        <section className="nch-sec nch-pop nch-apps-page" id="tools">
          <div className="nch-sec-head">
            <h1 className="nch-page-title"><i aria-hidden="true" />{t("title")}</h1>
            <span className="nch-seeall">{MAIN.length + TOOLS.length}</span>
          </div>
          <p className="nch-page-lead">{t("lead")}</p>
          <div className="nch-apps">
            {MAIN.map((tool) => (
              <Card key={tool.path} href={tool.fixed ? (lang === "az" ? "/ai" : "/" + lang + "/ai") : localeHref(lang, tool.path)} icon={tool.icon} name={tool.name[lang]} desc={tool.desc[lang]} open={open} />
            ))}
          </div>
        </section>

        <section className="nch-sec nch-pop" id="code-tools">
          <div className="nch-sec-head">
            <h2><i aria-hidden="true" />{t("code")}</h2>
            <span className="nch-seeall">{TOOLS.length}</span>
          </div>
          <div className="nch-apps">
            {codeTools.map(({ id, group }) => {
              if (seen.has(id)) return null;
              seen.add(id);
              const tool = TOOLS.find((x) => x.id === id);
              if (!tool) return null;
              return <Card key={id} href={toolPath(lang, id)} icon="code" name={tool.label[lang]} desc={group} open={open} />;
            })}
            {TOOLS.filter((x) => !seen.has(x.id)).map((tool) => (
              <Card key={tool.id} href={toolPath(lang, tool.id)} icon="code" name={tool.label[lang]} desc={t("code")} open={open} />
            ))}
          </div>
        </section>

        <nav className="nch-sec hub-links" aria-label={HUB_LINKS.title[lang]} style={{ display: "flex", flexWrap: "wrap", gap: "8px 16px", padding: "8px 4px 16px" }}>
          <b style={{ width: "100%" }}>{HUB_LINKS.title[lang]}</b>
          {HUB_LINKS.links.map((x) => (
            <a key={x.path} href={lang === "ru" && RU_GUIDE[x.path] ? RU_GUIDE[x.path] : localeHref(lang, x.path)}>{x.label[lang]}</a>
          ))}
          {lang === "ru" ? <a href="/ru/tools/character-count">Счётчик символов: количество символов в тексте</a> : null}
        </nav>

        <footer className="nch-foot">
          <nav aria-label="Nibras Code">
            <a href={homePath(lang)}>{t("home")}</a>
            <a href={localeHref(lang, "/apps")}>{t("apps")}</a>
            <a href={articlesPath(lang)}>{t("articles")}</a>
            <a href={faqPath(lang)}>{t("faq")}</a>
          </nav>
          <div className="nch-foot-social"><SocialIcons /></div>
          <ProfileLinks />
          <p>© 2026 Nibras Code</p>
          <p className="nch-foot-llms"><a href="/llms.txt">llms.txt</a></p>
        </footer>
      </div>
    </div>
  );
}

export { toolsPath };
