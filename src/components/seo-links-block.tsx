import { localeHref } from "@/lib/locale-path";
import { faqPath } from "@/lib/faq";
import { toolsPath } from "@/lib/tools";
import { articlesPath } from "@/data/articles";
import type { Lang } from "@/lib/i18n";

type L = Record<Lang, string>;

const COPY: Record<Lang, { title: string; p1: string; p2: string; links: string }> = {
  az: {
    title: "Nibras Code haqqında",
    p1: "Nibras Code — Mahir Əliyevin Azərbaycandan olan müstəqil layihəsidir. Burada pulsuz Android tətbiqləri (Mushafuk Quran oxuyucusu, Nibras Arabic, Nibras PDF, Nibras Nova brauzeri və başqaları), brauzerdə işləyən PDF, şəkil, video və QR alətləri, Developer Studio və Nibras AI köməkçisi bir yerdədir. Alətlərin çoxu faylları serverə yükləmir: hər şey cihazınızda emal olunur.",
    p2: "Sayt reklamsızdır və alətlər üçün qeydiyyat tələb olunmur. Azərbaycan, ingilis, türk, ərəb və rus dillərində işləyir. Aşağıdakı bölmələrdən lazım olan aləti, tətbiqi və ya bələdçini seçin.",
    links: "Faydalı keçidlər",
  },
  en: {
    title: "About Nibras Code",
    p1: "Nibras Code is an independent project by Mahir Aliyev from Azerbaijan. It brings together free Android apps (the Mushafuk Quran reader, Nibras Arabic, Nibras PDF, the Nibras Nova browser and more), PDF, image, video and QR tools that run in your browser, Developer Studio and the Nibras AI assistant. Most tools do not upload your files to a server: everything is processed on your device.",
    p2: "The site is ad-free and the tools need no sign-up. It works in Azerbaijani, English, Turkish, Arabic and Russian. Use the sections below to find the tool, app or guide you need.",
    links: "Useful links",
  },
  tr: {
    title: "Nibras Code hakkında",
    p1: "Nibras Code, Azerbaycan'dan Mahir Əliyev'in bağımsız projesidir. Ücretsiz Android uygulamaları (Mushafuk Kur'an okuyucu, Nibras Arabic, Nibras PDF, Nibras Nova tarayıcısı ve diğerleri), tarayıcıda çalışan PDF, görsel, video ve QR araçları, Developer Studio ve Nibras AI asistanı bir aradadır. Araçların çoğu dosyalarınızı sunucuya yüklemez: her şey cihazınızda işlenir.",
    p2: "Site reklamsızdır ve araçlar için kayıt gerekmez. Azerbaycanca, İngilizce, Türkçe, Arapça ve Rusça çalışır. İhtiyacınız olan aracı, uygulamayı veya rehberi aşağıdaki bölümlerden seçin.",
    links: "Faydalı bağlantılar",
  },
  ar: {
    title: "عن Nibras Code",
    p1: "Nibras Code مشروع مستقل لمحير علييف (Mahir Əliyev) من أذربيجان. يجمع تطبيقات أندرويد مجانية (قارئ القرآن Mushafuk وNibras Arabic وNibras PDF ومتصفح Nibras Nova وغيرها)، وأدوات PDF والصور والفيديو وQR التي تعمل في المتصفح، وDeveloper Studio ومساعد Nibras AI. معظم الأدوات لا ترفع ملفاتك إلى خادم: تتم المعالجة على جهازك.",
    p2: "الموقع بلا إعلانات ولا تتطلب الأدوات تسجيلاً. يعمل بالأذربيجانية والإنجليزية والتركية والعربية والروسية. اختر الأداة أو التطبيق أو الدليل الذي تحتاجه من الأقسام أدناه.",
    links: "روابط مفيدة",
  },
  ru: {
    title: "О Nibras Code",
    p1: "Nibras Code — независимый проект Махира Алиева (Mahir Əliyev) из Азербайджана. Здесь собраны бесплатные Android-приложения (читалка Корана Mushafuk, Nibras Arabic, Nibras PDF, браузер Nibras Nova и другие), инструменты PDF, изображений, видео и QR, работающие в браузере, Developer Studio и помощник Nibras AI. Большинство инструментов не загружают файлы на сервер: всё обрабатывается на вашем устройстве.",
    p2: "На сайте нет рекламы, а для инструментов не нужна регистрация. Он работает на азербайджанском, английском, турецком, арабском и русском языках. Выберите нужный инструмент, приложение или руководство в разделах ниже.",
    links: "Полезные ссылки",
  },
};

const LABELS: Record<string, L> = {
  apps: { az: "Tətbiqlər", en: "Apps", tr: "Uygulamalar", ar: "التطبيقات", ru: "Приложения" },
  tools: { az: "Alətlər", en: "Tools", tr: "Araçlar", ar: "الأدوات", ru: "Инструменты" },
  pdf: { az: "PDF alətləri", en: "PDF tools", tr: "PDF araçları", ar: "أدوات PDF", ru: "PDF-инструменты" },
  qr: { az: "QR kod", en: "QR codes", tr: "QR kod", ar: "رموز QR", ru: "QR-коды" },
  articles: { az: "Məqalələr", en: "Articles", tr: "Makaleler", ar: "المقالات", ru: "Статьи" },
  faq: { az: "Suallar", en: "FAQ", tr: "Sorular", ar: "الأسئلة", ru: "Вопросы" },
  ai: { az: "Nibras AI", en: "Nibras AI", tr: "Nibras AI", ar: "Nibras AI", ru: "Nibras AI" },
  studio: { az: "Developer Studio", en: "Developer Studio", tr: "Developer Studio", ar: "Developer Studio", ru: "Developer Studio" },
  about: { az: "Haqqında", en: "About", tr: "Hakkında", ar: "حول", ru: "О нас" },
  contact: { az: "Əlaqə", en: "Contact", tr: "İletişim", ar: "اتصل بنا", ru: "Контакты" },
};

/** Compact, crawlable description + internal links shown above the footer of the homepage. */
export function SeoLinksBlock({ lang }: { lang: Lang }) {
  const c = COPY[lang] ?? COPY.en;
  const links: [string, string][] = [
    [LABELS.apps[lang], localeHref(lang, "/apps")],
    [LABELS.tools[lang], toolsPath(lang)],
    [LABELS.pdf[lang], localeHref(lang, "/pdf")],
    [LABELS.qr[lang], localeHref(lang, "/qr")],
    [LABELS.articles[lang], articlesPath(lang)],
    [LABELS.faq[lang], faqPath(lang)],
    [LABELS.ai[lang], "/ai"],
    [LABELS.studio[lang], localeHref(lang, "/studio")],
    [LABELS.about[lang], localeHref(lang, "/about")],
    [LABELS.contact[lang], localeHref(lang, "/contact")],
  ];
  return (
    <section className="nch-seo" aria-labelledby="nch-seo-title">
      <h2 id="nch-seo-title"><i aria-hidden="true" />{c.title}</h2>
      <p>{c.p1}</p>
      <p>{c.p2}</p>
      <nav aria-label={c.links}>
        {links.map(([label, href]) => <a key={href + label} href={href}>{label}</a>)}
      </nav>
    </section>
  );
}

const THIN: Record<string, Record<Lang, { title: string; body: string[] }>> = {
  ai: {
    az: { title: "Nibras AI nədir?", body: ["Nibras AI, Nibras Code-un pulsuz süni intellekt köməkçisidir. Sual verə, kod yazdıra və ya izah etdirə, şəkil haqqında soruşa bilərsiniz. Cavab hazırlamaq üçün yazdığınız mətn serverə göndərilir; şəxsi məlumat yazmayın.", "Digər pulsuz alətlər üçün Alətlər bölməsinə, Android tətbiqləri üçün Tətbiqlər səhifəsinə, izahlar üçün Məqalələr və Suallar bölmələrinə baxın."] },
    en: { title: "What is Nibras AI?", body: ["Nibras AI is the free AI assistant from Nibras Code. You can ask questions, write or explain code, and ask about images. The text you send is processed on a server to create the answer, so please do not share private information.", "For other free tools open the Tools section, for Android apps see the Apps page, and for explanations read the Articles and FAQ."] },
    tr: { title: "Nibras AI nedir?", body: ["Nibras AI, Nibras Code'un ücretsiz yapay zekâ asistanıdır. Soru sorabilir, kod yazdırabilir veya açıklatabilir, görseller hakkında soru sorabilirsiniz. Cevap için gönderdiğiniz metin sunucuda işlenir; özel bilgi yazmayın.", "Diğer ücretsiz araçlar için Araçlar bölümüne, Android uygulamaları için Uygulamalar sayfasına, açıklamalar için Makaleler ve Sorular bölümlerine bakın."] },
    ar: { title: "ما هو Nibras AI؟", body: ["Nibras AI هو مساعد الذكاء الاصطناعي المجاني من Nibras Code. يمكنك طرح الأسئلة وكتابة الكود أو شرحه والسؤال عن الصور. يُعالَج النص الذي ترسله على خادم لإنشاء الإجابة، لذلك لا تشارك معلومات خاصة.", "للأدوات المجانية الأخرى افتح قسم الأدوات، ولتطبيقات أندرويد راجع صفحة التطبيقات، وللشروح اقرأ المقالات والأسئلة الشائعة."] },
    ru: { title: "Что такое Nibras AI?", body: ["Nibras AI — бесплатный ИИ-помощник от Nibras Code. Можно задавать вопросы, писать или объяснять код и спрашивать об изображениях. Отправленный текст обрабатывается на сервере, поэтому не указывайте личные данные.", "Другие бесплатные инструменты — в разделе «Инструменты», Android-приложения — на странице «Приложения», пояснения — в статьях и ответах на вопросы."] },
  },
  contact: {
    az: { title: "Nə barədə yaza bilərsiniz", body: ["Səhv tapmısınızsa, hansı səhifədə olduğunu və nə baş verdiyini yazın. Yeni alət və ya tətbiq təklifi, tərcümə düzəlişi və məxfilik sualları da qəbul olunur. Nibras Code şəxsi layihədir, ona görə cavab bir az vaxt apara bilər.", "Yazmazdan əvvəl Suallar bölməsinə baxın: PDF, QR, tətbiqlər və Nibras AI haqqında çox verilən sualların cavabı oradadır. Bütün alətlərin siyahısı Alətlər səhifəsində, Android tətbiqləri Tətbiqlər səhifəsindədir."] },
    en: { title: "What you can write about", body: ["If you found a bug, tell us which page it is on and what happened. Ideas for new tools or apps, translation fixes and privacy questions are welcome too. Nibras Code is a personal project, so a reply can take some time.", "Before writing, check the FAQ: answers about PDF, QR, the apps and Nibras AI are there. The full list of tools is on the Tools page, and the Android apps are on the Apps page."] },
    tr: { title: "Ne hakkında yazabilirsiniz", body: ["Bir hata bulduysanız hangi sayfada olduğunu ve ne olduğunu yazın. Yeni araç veya uygulama önerileri, çeviri düzeltmeleri ve gizlilik soruları da kabul edilir. Nibras Code kişisel bir projedir, bu yüzden yanıt biraz zaman alabilir.", "Yazmadan önce Sorular bölümüne bakın: PDF, QR, uygulamalar ve Nibras AI hakkında sık sorulan sorular oradadır. Tüm araçların listesi Araçlar sayfasında, Android uygulamaları Uygulamalar sayfasındadır."] },
    ar: { title: "عمّا يمكنك مراسلتنا", body: ["إذا وجدت خطأً فاذكر الصفحة وما حدث. كما نرحب باقتراحات أدوات أو تطبيقات جديدة وتصحيحات الترجمة وأسئلة الخصوصية. Nibras Code مشروع شخصي، لذا قد يستغرق الرد بعض الوقت.", "قبل المراسلة راجع الأسئلة الشائعة: هناك إجابات عن PDF وQR والتطبيقات وNibras AI. قائمة الأدوات كاملة في صفحة الأدوات، وتطبيقات أندرويد في صفحة التطبيقات."] },
    ru: { title: "О чём можно написать", body: ["Если вы нашли ошибку, укажите страницу и что произошло. Предложения новых инструментов или приложений, исправления переводов и вопросы о конфиденциальности тоже приветствуются. Nibras Code — личный проект, поэтому ответ может занять некоторое время.", "Перед письмом загляните в раздел вопросов: там есть ответы о PDF, QR, приложениях и Nibras AI. Полный список инструментов — на странице «Инструменты», Android-приложения — на странице «Приложения»."] },
  },
  telefon: {
    az: { title: "Telefon yoxlaması necə işləyir", body: ["Bu səhifə telefonun və ya planşetin əsas hissələrini brauzerdə yoxlamağa kömək edir: ekranda ölü piksel varmı, sensor bütün sahədə işləyirmi, kamera, səs, vibrasiya və batareya necədir. Heç nə quraşdırmaq lazım deyil və məlumatlar serverə göndərilmir.", "Telefon alanda və ya satanda, yaxud ekran dəyişəndən sonra sürətli yoxlama üçün faydalıdır. Başqa pulsuz alətlər üçün Alətlər səhifəsinə, suallar üçün Suallar bölməsinə baxın."] },
    en: { title: "How the phone check works", body: ["This page helps you test the main parts of a phone or tablet in the browser: dead pixels on the screen, whether the touch screen works everywhere, and the camera, sound, vibration and battery. Nothing needs to be installed and no data is sent to a server.", "It is handy before buying or selling a phone, or after a screen replacement. See the Tools page for more free tools and the FAQ for common questions."] },
    tr: { title: "Telefon kontrolü nasıl çalışır", body: ["Bu sayfa telefonun veya tabletin ana parçalarını tarayıcıda kontrol etmeye yardım eder: ekranda ölü piksel var mı, dokunmatik her yerde çalışıyor mu, kamera, ses, titreşim ve pil nasıl. Kurulum gerekmez ve veriler sunucuya gönderilmez.", "Telefon alırken veya satarken ya da ekran değişiminden sonra hızlı kontrol için kullanışlıdır. Diğer ücretsiz araçlar için Araçlar sayfasına, sorular için Sorular bölümüne bakın."] },
    ar: { title: "كيف يعمل فحص الهاتف", body: ["تساعدك هذه الصفحة على فحص الأجزاء الرئيسية للهاتف أو الجهاز اللوحي في المتصفح: البكسلات الميتة في الشاشة، وهل تعمل شاشة اللمس في كل مكان، والكاميرا والصوت والاهتزاز والبطارية. لا حاجة للتثبيت ولا تُرسل أي بيانات إلى خادم.", "وهي مفيدة قبل شراء هاتف أو بيعه أو بعد تغيير الشاشة. راجع صفحة الأدوات لمزيد من الأدوات المجانية والأسئلة الشائعة."] },
    ru: { title: "Как работает проверка телефона", body: ["Эта страница помогает проверить основные части телефона или планшета прямо в браузере: битые пиксели экрана, работу сенсора по всей площади, камеру, звук, вибрацию и батарею. Ничего устанавливать не нужно, данные на сервер не отправляются.", "Удобно перед покупкой или продажей телефона либо после замены экрана. Другие бесплатные инструменты — на странице «Инструменты», ответы — в разделе вопросов."] },
  },
  paket: {
    az: { title: "Paket adı yoxlaması nədir", body: ["Android tətbiqinin paket adı (məsələn com.nibras.pdf) tətbiqi cihazda və mağazada tanıdan unikal addır. Bu alət APK faylını brauzerdə açır və paket adını, versiyanı və əsas məlumatları göstərir. Fayl serverə yüklənmir.", "APK quraşdırmazdan əvvəl onun gözlədiyiniz tətbiq olduğunu yoxlamaq üçün faydalıdır. APK ilə bağlı digər alətlər Alətlər səhifəsində, Nibras Code tətbiqləri Tətbiqlər səhifəsindədir."] },
    en: { title: "What is the package name check", body: ["The package name of an Android app (for example com.nibras.pdf) is the unique name that identifies the app on the device and in stores. This tool opens an APK file in your browser and shows the package name, version and basic details. The file is not uploaded to a server.", "It is useful to confirm that an APK is the app you expect before installing it. Other tools are on the Tools page, and the Nibras Code apps are on the Apps page."] },
    tr: { title: "Paket adı kontrolü nedir", body: ["Bir Android uygulamasının paket adı (örneğin com.nibras.pdf), uygulamayı cihazda ve mağazalarda tanıtan benzersiz addır. Bu araç APK dosyasını tarayıcınızda açar ve paket adını, sürümü ve temel bilgileri gösterir. Dosya sunucuya yüklenmez.", "Bir APK'yı kurmadan önce beklediğiniz uygulama olduğunu doğrulamak için kullanışlıdır. Diğer araçlar Araçlar sayfasında, Nibras Code uygulamaları Uygulamalar sayfasındadır."] },
    ar: { title: "ما هو فحص اسم الحزمة", body: ["اسم حزمة تطبيق أندرويد (مثل com.nibras.pdf) هو الاسم الفريد الذي يعرّف التطبيق على الجهاز وفي المتاجر. تفتح هذه الأداة ملف APK في متصفحك وتعرض اسم الحزمة والإصدار والمعلومات الأساسية. لا يُرفع الملف إلى خادم.", "وهي مفيدة للتأكد من أن ملف APK هو التطبيق الذي تتوقعه قبل تثبيته. الأدوات الأخرى في صفحة الأدوات، وتطبيقات Nibras Code في صفحة التطبيقات."] },
    ru: { title: "Что такое проверка имени пакета", body: ["Имя пакета Android-приложения (например, com.nibras.pdf) — уникальное имя, по которому приложение узнают на устройстве и в магазинах. Этот инструмент открывает APK-файл в браузере и показывает имя пакета, версию и основные сведения. Файл не загружается на сервер.", "Полезно убедиться, что APK — именно то приложение, которое вы ожидаете, перед установкой. Другие инструменты — на странице «Инструменты», приложения Nibras Code — на странице «Приложения»."] },
  },
};

/** Short indexable explanation + internal links for thin pages (/contact, /telefon, /paket, /ai). */
export function ThinPageInfo({ lang, page }: { lang: Lang; page: keyof typeof THIN }) {
  const c = THIN[page][lang] ?? THIN[page].en;
  const links: [string, string][] = [
    [LABELS.tools[lang], toolsPath(lang)],
    [LABELS.apps[lang], localeHref(lang, "/apps")],
    [LABELS.articles[lang], articlesPath(lang)],
    [LABELS.faq[lang], faqPath(lang)],
  ];
  return (
    <section className="thin-info" aria-label={c.title}>
      <h2>{c.title}</h2>
      {c.body.map((p) => <p key={p}>{p}</p>)}
      <nav aria-label={LABELS.tools[lang]}>
        {links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
      </nav>
    </section>
  );
}
