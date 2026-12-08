import release from "@/data/nibrastube-release.json";
import type { Lang } from "@/lib/i18n";

export const NIBRASTUBE_RELEASE = release;
export const NIBRASTUBE_PATH = "/NibrasTube";

export function nibrasTubeFileUrl(abi: keyof typeof release.files) {
  return `${NIBRASTUBE_PATH}/${release.files[abi].name}`;
}

/** Size in MB (1 MB = 1024 × 1024 bytes, as Android shows it). */
export function nibrasTubeSize(abi: keyof typeof release.files) {
  return `${(release.files[abi].bytes / 1048576).toFixed(1)} MB`;
}

export function nibrasTubeDate() {
  const [y, m, d] = release.date.split("-");
  return `${d}.${m}.${y}`;
}

export type NibrasTubeCopy = {
  eyebrow: string;
  chip: string;
  lead: string;
  about: string[];
  feats: string[];
  free: string;
  version: string;
  size: string;
  android: string;
  updated: string;
  get64: string;
  get64note: string;
  get32: string;
  get32note: string;
  pick: string;
  shots: string;
  shotsNote: string;
  shotLabels: string[];
  installH: string;
  steps: string[];
  shaH: string;
  noticeH: string;
  notice: string;
  notGplay: string;
  apps: string;
};

export const NIBRASTUBE_COPY: Record<Lang, NibrasTubeCopy> = {
  az: {
    eyebrow: "Android tətbiqi",
    chip: "APK",
    lead: "Linki yapışdırın, keyfiyyəti seçin, yükləyin. Pulsuz, reklamsız, ödənişsiz.",
    about: [
      "NibrasTube videonu və ya yalnız səsi telefonunuza yükləyən Android tətbiqidir. Linki yapışdırırsınız və ya tətbiqin içində axtarırsınız, sonra yükləmədən əvvəl keyfiyyəti özünüz seçirsiniz: 4K-ya qədər.",
      "Tətbiq Nibras Code tərəfindən hazırlanıb. Heç bir reklam yoxdur və heç bir ödəniş tələb etmir.",
    ],
    feats: [
      "Yükləmə zamanı keyfiyyət seçimi: 4K-ya qədər, 60 kadr nişanı ilə",
      "Yalnız səs yükləmə",
      "Arxa planda yükləmə və yükləmə tarixçəsi",
      "Tətbiqin içində axtarış",
      "Qaranlıq və işıqlı tema, 5 dil: AZ, EN, TR, RU, AR",
      "Tətbiq daxilində yeniləmə yoxlaması",
    ],
    free: "Pulsuz",
    version: "Versiya",
    size: "Ölçü",
    android: "Android",
    updated: "Yenilənib",
    get64: "Android (64-bit, əksər telefonlar)",
    get64note: "Əksər müasir telefonlar üçün.",
    get32: "Android (32-bit, köhnə telefonlar)",
    get32note: "Yalnız 64-bit versiya qurulmursa.",
    pick: "Hansını seçəcəyinizi bilmirsiniz? 64-bit versiyanı yükləyin.",
    shots: "Ekran görüntüləri",
    shotsNote: "Ekran görüntülərindəki videolar nümunədir.",
    shotLabels: ["Ana səhifə", "Keyfiyyət seçimi", "Nibras Code tətbiqləri", "Ayarlar"],
    installH: "Necə quraşdırılır",
    steps: [
      "Telefonunuza uyğun APK faylını yükləyin.",
      "Faylı açın. Telefon soruşsa, brauzer və ya fayllar tətbiqi üçün “Naməlum mənbələrdən quraşdırma” icazəsini verin (Ayarlar → Təhlükəsizlik).",
      "“Quraşdır” düyməsinə basın və NibrasTube-u açın.",
    ],
    shaH: "SHA-256 yoxlama kodları",
    noticeH: "Qeyd",
    notice: "Yalnız yükləməyə hüququnuz olan məzmunu yükləyin. NibrasTube YouTube və ya başqa saytlarla əlaqəli deyil.",
    notGplay: "Tətbiq Google Play-də deyil, yalnız bu səhifədən APK kimi yüklənir.",
    apps: "Digər Nibras tətbiqləri",
  },
  en: {
    eyebrow: "Android app",
    chip: "APK",
    lead: "Paste a link, choose the quality, download. Free, no ads, no payment.",
    about: [
      "NibrasTube is an Android app that downloads a video, or only its audio, to your phone. You paste a link or search inside the app, then choose the quality yourself before you download: up to 4K.",
      "The app is made by Nibras Code. There are no ads and it asks for no payment.",
    ],
    feats: [
      "Pick the quality at download time: up to 4K, with a 60 fps badge",
      "Audio-only download",
      "Background downloads and a download history",
      "Search inside the app",
      "Dark and light theme, 5 languages: AZ, EN, TR, RU, AR",
      "Built-in update check",
    ],
    free: "Free",
    version: "Version",
    size: "Size",
    android: "Android",
    updated: "Updated",
    get64: "Android (64-bit, most phones)",
    get64note: "For most modern phones.",
    get32: "Android (32-bit, older phones)",
    get32note: "Only if the 64-bit version will not install.",
    pick: "Not sure which one? Download the 64-bit version.",
    shots: "Screenshots",
    shotsNote: "The screenshots show the Azerbaijani interface. The videos in them are samples.",
    shotLabels: ["Home screen", "Quality picker", "More Nibras Code apps", "Settings"],
    installH: "How to install",
    steps: [
      "Download the APK file that matches your phone.",
      "Open the file. If the phone asks, allow “Install unknown apps” for your browser or file manager (Settings → Security).",
      "Tap Install, then open NibrasTube.",
    ],
    shaH: "SHA-256 checksums",
    noticeH: "Note",
    notice: "Download only content you have the right to download. NibrasTube is not affiliated with YouTube or any other site.",
    notGplay: "The app is not on Google Play. It is downloaded as an APK from this page only.",
    apps: "More Nibras apps",
  },
  tr: {
    eyebrow: "Android uygulaması",
    chip: "APK",
    lead: "Bağlantıyı yapıştırın, kaliteyi seçin, indirin. Ücretsiz, reklamsız, ödemesiz.",
    about: [
      "NibrasTube, videoyu veya yalnızca sesi telefonunuza indiren bir Android uygulamasıdır. Bağlantıyı yapıştırır ya da uygulamanın içinde arama yaparsınız, indirmeden önce kaliteyi kendiniz seçersiniz: 4K’ya kadar.",
      "Uygulama Nibras Code tarafından hazırlandı. Reklam yoktur ve ödeme istemez.",
    ],
    feats: [
      "İndirme sırasında kalite seçimi: 4K’ya kadar, 60 kare rozetiyle",
      "Yalnızca ses indirme",
      "Arka planda indirme ve indirme geçmişi",
      "Uygulama içinde arama",
      "Koyu ve açık tema, 5 dil: AZ, EN, TR, RU, AR",
      "Uygulama içi güncelleme denetimi",
    ],
    free: "Ücretsiz",
    version: "Sürüm",
    size: "Boyut",
    android: "Android",
    updated: "Güncellendi",
    get64: "Android (64-bit, çoğu telefon)",
    get64note: "Çoğu modern telefon için.",
    get32: "Android (32-bit, eski telefonlar)",
    get32note: "Yalnızca 64-bit sürüm kurulmuyorsa.",
    pick: "Hangisini seçeceğinizi bilmiyor musunuz? 64-bit sürümü indirin.",
    shots: "Ekran görüntüleri",
    shotsNote: "Ekran görüntüleri Azerbaycan Türkçesi arayüzünü gösterir. İçindeki videolar örnektir.",
    shotLabels: ["Ana ekran", "Kalite seçimi", "Diğer Nibras Code uygulamaları", "Ayarlar"],
    installH: "Nasıl kurulur",
    steps: [
      "Telefonunuza uygun APK dosyasını indirin.",
      "Dosyayı açın. Telefon sorarsa tarayıcı veya dosya yöneticisi için “Bilinmeyen kaynaklardan yükleme” iznini verin (Ayarlar → Güvenlik).",
      "“Yükle”ye dokunun ve NibrasTube’u açın.",
    ],
    shaH: "SHA-256 doğrulama kodları",
    noticeH: "Not",
    notice: "Yalnızca indirmeye hakkınız olan içeriği indirin. NibrasTube, YouTube veya başka sitelerle bağlantılı değildir.",
    notGplay: "Uygulama Google Play’de değildir, yalnızca bu sayfadan APK olarak indirilir.",
    apps: "Diğer Nibras uygulamaları",
  },
  ar: {
    eyebrow: "تطبيق أندرويد",
    chip: "APK",
    lead: "الصق الرابط، اختر الجودة، ثم نزّل. مجاني، بلا إعلانات، بلا دفع.",
    about: [
      "NibrasTube تطبيق أندرويد ينزّل الفيديو أو الصوت فقط إلى هاتفك. تلصق الرابط أو تبحث داخل التطبيق، ثم تختار الجودة بنفسك قبل التنزيل: حتى 4K.",
      "التطبيق من تطوير Nibras Code. لا توجد إعلانات ولا يطلب أي دفع.",
    ],
    feats: [
      "اختيار الجودة وقت التنزيل: حتى 4K مع شارة 60 إطارًا",
      "تنزيل الصوت فقط",
      "تنزيل في الخلفية وسجل للتنزيلات",
      "بحث داخل التطبيق",
      "سمة داكنة وفاتحة، و5 لغات: AZ وEN وTR وRU وAR",
      "فحص التحديثات من داخل التطبيق",
    ],
    free: "مجاني",
    version: "الإصدار",
    size: "الحجم",
    android: "أندرويد",
    updated: "آخر تحديث",
    get64: "أندرويد (64 بت، معظم الهواتف)",
    get64note: "لمعظم الهواتف الحديثة.",
    get32: "أندرويد (32 بت، الهواتف القديمة)",
    get32note: "فقط إذا لم يُثبَّت إصدار 64 بت.",
    pick: "لا تعرف أيهما تختار؟ نزّل إصدار 64 بت.",
    shots: "لقطات الشاشة",
    shotsNote: "لقطات الشاشة تعرض الواجهة بالأذرية. الفيديوهات فيها أمثلة.",
    shotLabels: ["الشاشة الرئيسية", "اختيار الجودة", "المزيد من تطبيقات Nibras Code", "الإعدادات"],
    installH: "طريقة التثبيت",
    steps: [
      "نزّل ملف APK المناسب لهاتفك.",
      "افتح الملف. إذا سأل الهاتف، اسمح بـ«تثبيت التطبيقات من مصادر غير معروفة» للمتصفح أو مدير الملفات (الإعدادات ← الأمان).",
      "اضغط «تثبيت» ثم افتح NibrasTube.",
    ],
    shaH: "رموز التحقق SHA-256",
    noticeH: "ملاحظة",
    notice: "نزّل فقط المحتوى الذي لديك الحق في تنزيله. NibrasTube غير تابع لـ YouTube أو لأي موقع آخر.",
    notGplay: "التطبيق ليس على Google Play، ويُنزَّل كملف APK من هذه الصفحة فقط.",
    apps: "المزيد من تطبيقات Nibras",
  },
  ru: {
    eyebrow: "Android-приложение",
    chip: "APK",
    lead: "Вставьте ссылку, выберите качество, скачайте. Бесплатно, без рекламы, без оплаты.",
    about: [
      "NibrasTube — Android-приложение, которое скачивает видео или только звук на телефон. Вы вставляете ссылку или ищете прямо в приложении, а перед загрузкой сами выбираете качество: до 4K.",
      "Приложение сделано Nibras Code. В нём нет рекламы, оплата не требуется.",
    ],
    feats: [
      "Выбор качества при загрузке: до 4K, со значком 60 к/с",
      "Загрузка только звука",
      "Загрузка в фоне и история загрузок",
      "Поиск внутри приложения",
      "Тёмная и светлая темы, 5 языков: AZ, EN, TR, RU, AR",
      "Проверка обновлений внутри приложения",
    ],
    free: "Бесплатно",
    version: "Версия",
    size: "Размер",
    android: "Android",
    updated: "Обновлено",
    get64: "Android (64-бит, большинство телефонов)",
    get64note: "Для большинства современных телефонов.",
    get32: "Android (32-бит, старые телефоны)",
    get32note: "Только если 64-битная версия не устанавливается.",
    pick: "Не знаете, какую выбрать? Скачайте 64-битную версию.",
    shots: "Скриншоты",
    shotsNote: "На скриншотах азербайджанский интерфейс. Видео на них — примеры.",
    shotLabels: ["Главный экран", "Выбор качества", "Другие приложения Nibras Code", "Настройки"],
    installH: "Как установить",
    steps: [
      "Скачайте APK-файл, подходящий вашему телефону.",
      "Откройте файл. Если телефон спросит, разрешите «Установку неизвестных приложений» для браузера или файлового менеджера (Настройки → Безопасность).",
      "Нажмите «Установить» и откройте NibrasTube.",
    ],
    shaH: "Контрольные суммы SHA-256",
    noticeH: "Примечание",
    notice: "Скачивайте только то, что у вас есть право скачивать. NibrasTube не связан с YouTube и другими сайтами.",
    notGplay: "Приложения нет в Google Play. Оно скачивается как APK только с этой страницы.",
    apps: "Другие приложения Nibras",
  },
};
