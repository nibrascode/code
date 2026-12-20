import type { Lang } from "@/lib/i18n";

/**
 * Homepage "Latest articles" + /articles pages.
 * To add an article: append one object to ARTICLES (newest first is automatic by `date`).
 * Every text field must be filled in all 5 languages (az, en, tr, ar, ru).
 */

export type L = Record<Lang, string>;

/** A paragraph/list item is plain text, or a sequence of strings and links ({ t, href }). href is a site path without locale, e.g. "/apps/mushafuk". */
export type Inline = string | { t: string; href: string };
export type Rich = string | Inline[];

export type ArticleBlock =
  | { type: "p"; text: Rich }
  | { type: "h"; text: string }
  | { type: "ul"; items: Rich[] };

export type Article = {
  slug: string;
  /** ISO date (YYYY-MM-DD) of publication. */
  date: string;
  /** ISO date of last update, if different. */
  updated?: string;
  category: L;
  title: L;
  excerpt: L;
  description: L;
  body: Record<Lang, ArticleBlock[]>;
};

const AI: L = { az: "Süni intellekt", en: "Artificial intelligence", tr: "Yapay zekâ", ar: "الذكاء الاصطناعي", ru: "Искусственный интеллект" };
const GUIDE: L = { az: "Bələdçi", en: "Guide", tr: "Rehber", ar: "دليل", ru: "Руководство" };
const TOOLS: L = { az: "Alətlər", en: "Tools", tr: "Araçlar", ar: "أدوات", ru: "Инструменты" };

export const ARTICLES: Article[] = [
  {
    slug: "gpt-6-2-ve-gpt-6-3-astra",
    date: "2026-12-20",
    category: AI,
    title: {
      az: "GPT-6.2 və GPT-6.3 Astra: fərqlər, qiymətlər və hansını seçmək",
      en: "GPT-6.2 and GPT-6.3 Astra: differences, pricing and which one to choose",
      tr: "GPT-6.2 ve GPT-6.3 Astra: farklar, fiyatlar ve hangisini seçmeli",
      ar: "GPT-6.2 وGPT-6.3 Astra: الفروق والأسعار وأيهما تختار",
      ru: "GPT-6.2 и GPT-6.3 Astra: отличия, цены и какую модель выбрать",
    },
    excerpt: {
      az: "OpenAI 17 noyabr 2026-da GPT-6.2 Astra və Sol, 11 dekabr 2026-da isə GPT-6.3 Astra modelini təqdim etdi. İki model arasındakı əsas fərqlər və praktik seçim məsləhətləri.",
      en: "OpenAI released GPT-6.2 Astra and Sol on November 17, 2026, and GPT-6.3 Astra on December 11, 2026. The main differences between the two models and practical tips for choosing.",
      tr: "OpenAI, 17 Kasım 2026'da GPT-6.2 Astra ve Sol'u, 11 Aralık 2026'da ise GPT-6.3 Astra'yı tanıttı. İki model arasındaki temel farklar ve seçim için pratik öneriler.",
      ar: "أطلقت OpenAI نموذجي GPT-6.2 Astra وSol في 17 نوفمبر 2026، ثم GPT-6.3 Astra في 11 ديسمبر 2026. أهم الفروق بين النموذجين ونصائح عملية للاختيار.",
      ru: "OpenAI выпустила GPT-6.2 Astra и Sol 17 ноября 2026 года, а GPT-6.3 Astra — 11 декабря 2026 года. Главные отличия двух моделей и практические советы по выбору.",
    },
    description: {
      az: "GPT-6.2 və GPT-6.3 Astra nədir, nə vaxt çıxıb, API qiymətləri eynidirmi və 6.3-də nə yenidir: səs və video anlayışı, persistent rejim və 3 dəfə çox istifadə.",
      en: "What GPT-6.2 and GPT-6.3 Astra are, when they launched, whether API prices are the same, and what is new in 6.3: audio and video understanding, persistent mode and 3x usage.",
      tr: "GPT-6.2 ve GPT-6.3 Astra nedir, ne zaman çıktı, API fiyatları aynı mı ve 6.3'te ne yeni: ses ve video anlama, persistent mod ve 3 kat kullanım.",
      ar: "ما هما GPT-6.2 وGPT-6.3 Astra، ومتى صدر كل منهما، وهل أسعار API متطابقة، وما الجديد في 6.3: فهم الصوت والفيديو ووضع العمل المستمر واستخدام أكبر بثلاث مرات.",
      ru: "Что такое GPT-6.2 и GPT-6.3 Astra, когда они вышли, одинаковы ли цены API и что нового в 6.3: понимание аудио и видео, постоянный режим и в 3 раза больше использования.",
    },
    body: {
      az: [
        { type: "p", text: "OpenAI-nin Astra xətti ən çətin peşəkar işlər üçün nəzərdə tutulan flaqman modellərdir. GPT-6.2 Astra 17 noyabr 2026-da GPT-6.2 Sol ilə birlikdə, GPT-6.3 Astra isə 11 dekabr 2026-da təqdim olundu. Sol gündəlik kod və yazı işləri üçün daha ucuz modeldir, Astra isə ən mürəkkəb tapşırıqlar üçündür." },
        { type: "h", text: "GPT-6.2 Astra nə gətirdi" },
        { type: "ul", items: [
          "OpenAI-nin məlumatına görə, GPT-6.2 Astra çətin çoxmərhələli işləri GPT-6 Astra-dan daha yaxşı və daha az xərclə yerinə yetirir.",
          "API qiyməti 20% endirildi: hər milyon giriş tokeni üçün 8 dollar, keşlənmiş giriş üçün 0,40 dollar, çıxış üçün 40 dollar.",
          "GPT-6.2 Sol kod tapşırıqlarında Astra-ya yaxın nəticəni təxminən beşdə bir xərclə verir.",
        ] },
        { type: "h", text: "GPT-6.3 Astra-da nə yenidir" },
        { type: "ul", items: [
          "İlk dəfə səs və videonu birbaşa anlayır: transkript və ya ayrı-ayrı kadrlar əvəzinə nitqi, səsi və hərəkəti birlikdə qiymətləndirir.",
          "Kod, vizual dizayn və peşəkar iş üzrə təkmilləşdirilib. OpenAI-yə görə, 855 veb sayt sorğusunda qiymətləndiricilər beş müqayisədən təxminən dördündə 6.3-ün dizaynını 6.2-dən üstün tutub.",
          "Uzun işlər üçün persistent rejim var: Codex-də model bir tapşırıq üzərində uzun müddət, 24 saata qədər işləyə bilər.",
          "ChatGPT Plus, Pro və Business istifadəçiləri GPT-6.2 Astra ilə müqayisədə 3 dəfə çox istifadə imkanı alır, API-də isə xidmət sürəti 25% artırılıb.",
        ] },
        { type: "h", text: "Qiymət və əlçatanlıq" },
        { type: "p", text: "API-də GPT-6.3 Astra-nın token qiymətləri GPT-6.2 Astra ilə eynidir: milyon giriş tokeni üçün 8 dollar, keşlənmiş giriş üçün 0,40 dollar, çıxış üçün 40 dollar. Model API-də gpt-6.3-astra adı ilə mövcuddur. ChatGPT və Codex-də Plus, Pro, Business, Edu və Enterprise planlarına təqdim olunur." },
        { type: "h", text: "Hansını seçmək" },
        { type: "p", text: "Səs və ya video ilə işləyirsinizsə, uzun və mürəkkəb kod layihəsi və ya dizayn tapşırığı varsa, GPT-6.3 Astra daha uyğundur. Gündəlik yazı, tərcümə və sadə kod üçün isə daha ucuz Sol modelləri çox vaxt kifayət edir. Model adları tez dəyişdiyi üçün ən etibarlı yol eyni real tapşırığı bir neçə modeldə sınamaqdır." },
        { type: "p", text: ["Modelləri müqayisə etmək üçün ", { t: "süni intellekt modellərini seçmək haqqında məqaləmizə", href: "/articles/ai-model-secimi-kod-ve-gundelik-is" }, " baxın və ya suallarınızı ", { t: "Nibras AI", href: "/ai" }, " köməkçisinə verin."] },
      ],
      en: [
        { type: "p", text: "OpenAI's Astra line is its flagship family for the hardest professional work. GPT-6.2 Astra launched on November 17, 2026 together with GPT-6.2 Sol, and GPT-6.3 Astra followed on December 11, 2026. Sol is the cheaper model for everyday coding and writing, while Astra is aimed at the most demanding tasks." },
        { type: "h", text: "What GPT-6.2 Astra brought" },
        { type: "ul", items: [
          "According to OpenAI, GPT-6.2 Astra handles difficult multi-step work better than GPT-6 Astra and at a lower cost.",
          "API prices were cut by 20%: $8 per million input tokens, $0.40 per million cached input tokens and $40 per million output tokens.",
          "GPT-6.2 Sol comes close to Astra on coding tasks at about one-fifth of the cost.",
        ] },
        { type: "h", text: "What is new in GPT-6.3 Astra" },
        { type: "ul", items: [
          "For the first time it understands audio and video directly, taking in speech, sound and motion together instead of relying on a transcript or separate frames.",
          "It is improved for coding, visual design and professional work. OpenAI says that across 855 website prompts, reviewers preferred the designs made by 6.3 over 6.2 in nearly four out of five comparisons.",
          "A persistent mode supports long-running work: in Codex the model can keep working on one task for a long time, up to 24 hours.",
          "ChatGPT Plus, Pro and Business users get 3x the usage compared with GPT-6.2 Astra, and API serving speed increased by 25%.",
        ] },
        { type: "h", text: "Pricing and availability" },
        { type: "p", text: "In the API, GPT-6.3 Astra has the same token prices as GPT-6.2 Astra: $8 per million input tokens, $0.40 for cached input and $40 per million output tokens. The API model name is gpt-6.3-astra. In ChatGPT and Codex it is rolling out to Plus, Pro, Business, Edu and Enterprise plans." },
        { type: "h", text: "Which one to choose" },
        { type: "p", text: "If you work with audio or video, or have a long, complex coding or design task, GPT-6.3 Astra is the better fit. For everyday writing, translation and simple code, the cheaper Sol models are often enough. Because model names change quickly, the most reliable approach is to test the same real task on a few models." },
        { type: "p", text: ["To compare models, read ", { t: "our article on choosing an AI model", href: "/articles/ai-model-secimi-kod-ve-gundelik-is" }, " or ask the ", { t: "Nibras AI", href: "/ai" }, " assistant."] },
      ],
      tr: [
        { type: "p", text: "OpenAI'nin Astra serisi, en zor profesyonel işler için tasarlanmış amiral gemisi modellerdir. GPT-6.2 Astra, 17 Kasım 2026'da GPT-6.2 Sol ile birlikte, GPT-6.3 Astra ise 11 Aralık 2026'da tanıtıldı. Sol, günlük kodlama ve yazı işleri için daha uygun fiyatlı modeldir; Astra ise en karmaşık görevler içindir." },
        { type: "h", text: "GPT-6.2 Astra ne getirdi" },
        { type: "ul", items: [
          "OpenAI'ye göre GPT-6.2 Astra, zor ve çok adımlı işleri GPT-6 Astra'dan daha iyi ve daha düşük maliyetle yapıyor.",
          "API fiyatları %20 düşürüldü: milyon giriş tokeni başına 8 dolar, önbelleğe alınmış giriş için 0,40 dolar, çıkış için 40 dolar.",
          "GPT-6.2 Sol, kodlama görevlerinde Astra'ya yakın sonucu yaklaşık beşte bir maliyetle veriyor.",
        ] },
        { type: "h", text: "GPT-6.3 Astra'da ne yeni" },
        { type: "ul", items: [
          "İlk kez sesi ve videoyu doğrudan anlıyor: transkript veya ayrı kareler yerine konuşmayı, sesi ve hareketi birlikte değerlendiriyor.",
          "Kodlama, görsel tasarım ve profesyonel iş için geliştirildi. OpenAI'ye göre 855 web sitesi isteminde değerlendiriciler, karşılaştırmaların yaklaşık beş üzerinden dördünde 6.3'ün tasarımlarını 6.2'ye tercih etti.",
          "Uzun süren işler için persistent mod var: Codex'te model tek bir görev üzerinde uzun süre, 24 saate kadar çalışabilir.",
          "ChatGPT Plus, Pro ve Business kullanıcıları GPT-6.2 Astra'ya göre 3 kat kullanım hakkı alıyor; API'de sunum hızı %25 artırıldı.",
        ] },
        { type: "h", text: "Fiyat ve erişim" },
        { type: "p", text: "API'de GPT-6.3 Astra'nın token fiyatları GPT-6.2 Astra ile aynı: milyon giriş tokeni başına 8 dolar, önbelleğe alınmış giriş için 0,40 dolar, çıkış için 40 dolar. API model adı gpt-6.3-astra. ChatGPT ve Codex'te Plus, Pro, Business, Edu ve Enterprise planlarına sunuluyor." },
        { type: "h", text: "Hangisini seçmeli" },
        { type: "p", text: "Ses veya video ile çalışıyorsanız ya da uzun ve karmaşık bir kodlama veya tasarım göreviniz varsa GPT-6.3 Astra daha uygundur. Günlük yazı, çeviri ve basit kod için daha uygun fiyatlı Sol modelleri çoğu zaman yeterlidir. Model adları hızla değiştiği için en güvenilir yol, aynı gerçek görevi birkaç modelde denemektir." },
        { type: "p", text: ["Modelleri karşılaştırmak için ", { t: "yapay zekâ modeli seçimi hakkındaki makalemize", href: "/articles/ai-model-secimi-kod-ve-gundelik-is" }, " bakın veya sorularınızı ", { t: "Nibras AI", href: "/ai" }, " asistanına sorun."] },
      ],
      ar: [
        { type: "p", text: "سلسلة Astra من OpenAI هي النماذج الرائدة المخصصة لأصعب الأعمال المهنية. صدر GPT-6.2 Astra في 17 نوفمبر 2026 مع GPT-6.2 Sol، ثم صدر GPT-6.3 Astra في 11 ديسمبر 2026. نموذج Sol هو الخيار الأقل تكلفة للبرمجة والكتابة اليومية، بينما يستهدف Astra المهام الأكثر تعقيدًا." },
        { type: "h", text: "ما الذي قدمه GPT-6.2 Astra" },
        { type: "ul", items: [
          "وفقًا لـ OpenAI، ينجز GPT-6.2 Astra الأعمال الصعبة متعددة الخطوات بشكل أفضل من GPT-6 Astra وبتكلفة أقل.",
          "انخفضت أسعار API بنسبة 20%: 8 دولارات لكل مليون رمز إدخال، و0.40 دولار للإدخال المخزن مؤقتًا، و40 دولارًا لكل مليون رمز إخراج.",
          "يقترب GPT-6.2 Sol من Astra في مهام البرمجة بنحو خُمس التكلفة.",
        ] },
        { type: "h", text: "ما الجديد في GPT-6.3 Astra" },
        { type: "ul", items: [
          "يفهم الصوت والفيديو مباشرة لأول مرة، فيتعامل مع الكلام والصوت والحركة معًا بدلًا من الاعتماد على نص مكتوب أو إطارات منفصلة.",
          "تم تحسينه للبرمجة والتصميم المرئي والعمل المهني. تقول OpenAI إنه عبر 855 طلبًا لمواقع ويب، فضّل المقيّمون تصاميم 6.3 على 6.2 في نحو أربع من كل خمس مقارنات.",
          "يتوفر وضع العمل المستمر للمهام الطويلة: في Codex يمكن للنموذج مواصلة العمل على مهمة واحدة لفترة طويلة تصل إلى 24 ساعة.",
          "يحصل مستخدمو ChatGPT Plus وPro وBusiness على استخدام أكبر بثلاث مرات مقارنة بـ GPT-6.2 Astra، وزادت سرعة الخدمة في API بنسبة 25%.",
        ] },
        { type: "h", text: "الأسعار والتوفر" },
        { type: "p", text: "في API، أسعار الرموز لـ GPT-6.3 Astra هي نفسها لـ GPT-6.2 Astra: 8 دولارات لكل مليون رمز إدخال، و0.40 دولار للإدخال المخزن مؤقتًا، و40 دولارًا لكل مليون رمز إخراج. اسم النموذج في API هو gpt-6.3-astra. ويتم طرحه في ChatGPT وCodex لخطط Plus وPro وBusiness وEdu وEnterprise." },
        { type: "h", text: "أيهما تختار" },
        { type: "p", text: "إذا كنت تعمل مع الصوت أو الفيديو، أو لديك مشروع برمجة أو تصميم طويل ومعقد، فإن GPT-6.3 Astra هو الأنسب. أما للكتابة اليومية والترجمة والبرمجة البسيطة فغالبًا ما تكفي نماذج Sol الأقل تكلفة. ولأن أسماء النماذج تتغير بسرعة، فإن الطريقة الأكثر موثوقية هي تجربة المهمة الحقيقية نفسها على عدة نماذج." },
        { type: "p", text: ["لمقارنة النماذج، اقرأ ", { t: "مقالتنا عن اختيار نموذج الذكاء الاصطناعي", href: "/articles/ai-model-secimi-kod-ve-gundelik-is" }, " أو اسأل مساعد ", { t: "Nibras AI", href: "/ai" }, "."] },
      ],
      ru: [
        { type: "p", text: "Линейка Astra от OpenAI — это флагманские модели для самой сложной профессиональной работы. GPT-6.2 Astra вышла 17 ноября 2026 года вместе с GPT-6.2 Sol, а GPT-6.3 Astra — 11 декабря 2026 года. Sol — более доступная модель для повседневного кода и текстов, а Astra предназначена для самых сложных задач." },
        { type: "h", text: "Что принесла GPT-6.2 Astra" },
        { type: "ul", items: [
          "По данным OpenAI, GPT-6.2 Astra справляется со сложной многошаговой работой лучше GPT-6 Astra и с меньшими затратами.",
          "Цены API снижены на 20%: 8 долларов за миллион входных токенов, 0,40 доллара за кэшированный ввод и 40 долларов за миллион выходных токенов.",
          "GPT-6.2 Sol в задачах программирования показывает результат, близкий к Astra, примерно за пятую часть стоимости.",
        ] },
        { type: "h", text: "Что нового в GPT-6.3 Astra" },
        { type: "ul", items: [
          "Впервые модель напрямую понимает аудио и видео: она воспринимает речь, звук и движение вместе, а не опирается на расшифровку или отдельные кадры.",
          "Улучшены программирование, визуальный дизайн и профессиональная работа. По данным OpenAI, в 855 запросах на создание сайтов оценщики примерно в четырёх случаях из пяти предпочли дизайн 6.3 дизайну 6.2.",
          "Для длительной работы есть постоянный режим: в Codex модель может долго работать над одной задачей, до 24 часов.",
          "Пользователи ChatGPT Plus, Pro и Business получают в 3 раза больше использования по сравнению с GPT-6.2 Astra, а скорость обслуживания в API выросла на 25%.",
        ] },
        { type: "h", text: "Цены и доступность" },
        { type: "p", text: "В API цены на токены у GPT-6.3 Astra такие же, как у GPT-6.2 Astra: 8 долларов за миллион входных токенов, 0,40 доллара за кэшированный ввод и 40 долларов за миллион выходных токенов. Имя модели в API — gpt-6.3-astra. В ChatGPT и Codex она становится доступна на планах Plus, Pro, Business, Edu и Enterprise." },
        { type: "h", text: "Какую модель выбрать" },
        { type: "p", text: "Если вы работаете с аудио или видео либо у вас долгая и сложная задача по коду или дизайну, лучше подойдёт GPT-6.3 Astra. Для повседневных текстов, перевода и простого кода чаще всего достаточно более доступных моделей Sol. Поскольку названия моделей быстро меняются, надёжнее всего проверить одну и ту же реальную задачу на нескольких моделях." },
        { type: "p", text: ["Чтобы сравнить модели, прочитайте ", { t: "нашу статью о выборе модели ИИ", href: "/articles/ai-model-secimi-kod-ve-gundelik-is" }, " или задайте вопрос помощнику ", { t: "Nibras AI", href: "/ai" }, "."] },
      ],
    },
  },
  {
    slug: "ai-model-secimi-kod-ve-gundelik-is",
    date: "2026-12-20",
    category: AI,
    title: {
      az: "Süni intellekt modelləri: kod və gündəlik iş üçün düzgün köməkçini necə seçmək olar",
      en: "AI models compared: how to choose the right assistant for coding and everyday work",
      tr: "Yapay zekâ modelleri: kodlama ve günlük iş için doğru asistanı nasıl seçersiniz",
      ar: "مقارنة نماذج الذكاء الاصطناعي: كيف تختار المساعد المناسب للبرمجة والعمل اليومي",
      ru: "Модели ИИ: как выбрать подходящего помощника для кода и повседневной работы",
    },
    excerpt: {
      az: "ChatGPT, Claude, Gemini, Grok və digər köməkçilər arasında seçim edərkən model adına deyil, tapşırığınıza baxın. Praktik meyarlar və sadə yoxlama üsulu.",
      en: "When choosing between ChatGPT, Claude, Gemini, Grok and others, look at your task rather than the model name. Practical criteria and a simple way to test.",
      tr: "ChatGPT, Claude, Gemini, Grok ve diğerleri arasında seçim yaparken model adına değil, görevinize bakın. Pratik ölçütler ve basit bir test yöntemi.",
      ar: "عند الاختيار بين ChatGPT وClaude وGemini وGrok وغيرها، انظر إلى مهمتك لا إلى اسم النموذج. معايير عملية وطريقة بسيطة للاختبار.",
      ru: "Выбирая между ChatGPT, Claude, Gemini, Grok и другими, смотрите на свою задачу, а не на название модели. Практические критерии и простой способ проверки.",
    },
    description: {
      az: "Süni intellekt köməkçisini necə seçmək olar: kod yazmaq, mətn, tərcümə və araşdırma üçün meyarlar, cavabları yoxlamaq və Nibras AI-dan istifadə.",
      en: "How to choose an AI assistant: criteria for coding, writing, translation and research, how to verify answers, and using Nibras AI.",
      tr: "Yapay zekâ asistanı nasıl seçilir: kodlama, yazı, çeviri ve araştırma için ölçütler, yanıtları doğrulama ve Nibras AI kullanımı.",
      ar: "كيف تختار مساعد الذكاء الاصطناعي: معايير للبرمجة والكتابة والترجمة والبحث، وكيفية التحقق من الإجابات واستخدام Nibras AI.",
      ru: "Как выбрать ИИ-помощника: критерии для программирования, текстов, перевода и поиска, проверка ответов и использование Nibras AI.",
    },
    body: {
      az: [
        { type: "p", text: "Bu gün bir neçə böyük süni intellekt köməkçisi var: OpenAI-nin ChatGPT-si, Anthropic-in Claude-u, Google-un Gemini-si, xAI-nin Grok-u, Microsoft Copilot və Meta AI. Hər şirkət modellərini müntəzəm yeniləyir, ona görə \"hansı model ən yaxşıdır\" sualının daimi cavabı yoxdur. Daha faydalı sual budur: hansı köməkçi mənim konkret tapşırığımı daha yaxşı həll edir?" },
        { type: "h", text: "Əvvəlcə tapşırığı müəyyən edin" },
        { type: "ul", items: [
          "Kod yazmaq və səhvləri tapmaq: uzun kodu başa düşmək, izah etmək və düzəliş təklif etmək bacarığı vacibdir. Təklif olunan kodu həmişə özünüz işə salıb yoxlayın.",
          "Mətn yazmaq və redaktə etmək: üslub, dəqiqlik və dilin təbiiliyinə diqqət edin. Azərbaycan, türk, ərəb və rus dillərində nəticə modellər arasında fərqlənə bilər.",
          "Tərcümə: eyni mətni iki fərqli köməkçiyə tərcümə etdirib nəticələri müqayisə etmək keyfiyyəti artırır.",
          "Araşdırma: mənbə göstərən və veb axtarışı olan rejimlər faydalıdır, amma mənbələri özünüz açın və yoxlayın.",
        ] },
        { type: "h", text: "Sadə müqayisə üsulu" },
        { type: "p", text: "Öz real işinizdən 3–5 tapşırıq seçin: məsələn, bir funksiyadakı səhvi tapmaq, qısa e-poçt yazmaq və ya bir paraqrafı tərcümə etmək. Eyni sorğunu bir neçə köməkçiyə verin və nəticələri dəqiqlik, aydınlıq və sürətə görə müqayisə edin. Bu, reytinq cədvəllərindən daha etibarlı nəticə verir, çünki sizin işinizə əsaslanır." },
        { type: "h", text: "Cavablara tənqidi yanaşın" },
        { type: "p", text: "Böyük dil modelləri bəzən inamla səhv məlumat verə bilər — buna \"hallüsinasiya\" deyilir. Rəqəmləri, tarixləri, mənbələri və kodu həmişə yoxlayın. Şifrə, şəxsi məlumat və ya məxfi sənədləri sorğuya əlavə etməyin." },
        { type: "h", text: "Nibras AI" },
        { type: "p", text: ["Nibras Code-un ", { t: "Nibras AI", href: "/ai" }, " köməkçisi suallara cavab vermək, mətn yazmaq və kodla işləmək üçün brauzerdə işləyir. Proqramlaşdırma öyrənmək üçün isə ", { t: "proqramlaşdırma dərslərinə", href: "/programming" }, " baxa bilərsiniz."] },
      ],
      en: [
        { type: "p", text: "There are several major AI assistants today: OpenAI's ChatGPT, Anthropic's Claude, Google's Gemini, xAI's Grok, Microsoft Copilot and Meta AI. Each company updates its models regularly, so there is no permanent answer to \"which model is best\". A more useful question is: which assistant solves my specific task better?" },
        { type: "h", text: "Start with the task" },
        { type: "ul", items: [
          "Writing code and finding bugs: the ability to understand, explain and fix longer code matters. Always run and test suggested code yourself.",
          "Writing and editing text: pay attention to style, accuracy and how natural the language sounds. Results in Azerbaijani, Turkish, Arabic and Russian can differ between models.",
          "Translation: asking two different assistants to translate the same text and comparing the results improves quality.",
          "Research: modes that cite sources and search the web are helpful, but open and check the sources yourself.",
        ] },
        { type: "h", text: "A simple way to compare" },
        { type: "p", text: "Pick 3–5 tasks from your real work, such as finding a bug in a function, writing a short email or translating a paragraph. Give the same prompt to several assistants and compare the results for accuracy, clarity and speed. This is more reliable than leaderboards because it is based on your own work." },
        { type: "h", text: "Check the answers critically" },
        { type: "p", text: "Large language models can sometimes state wrong information confidently — this is called a \"hallucination\". Always verify numbers, dates, sources and code. Do not paste passwords, personal data or confidential documents into a prompt." },
        { type: "h", text: "Nibras AI" },
        { type: "p", text: ["Nibras Code's ", { t: "Nibras AI", href: "/ai" }, " assistant runs in the browser to answer questions, write text and work with code. To learn programming, see the ", { t: "programming lessons", href: "/programming" }, "."] },
      ],
      tr: [
        { type: "p", text: "Bugün birkaç büyük yapay zekâ asistanı var: OpenAI'nin ChatGPT'si, Anthropic'in Claude'u, Google'ın Gemini'si, xAI'nin Grok'u, Microsoft Copilot ve Meta AI. Her şirket modellerini düzenli olarak güncelliyor, bu yüzden \"hangi model en iyi\" sorusunun kalıcı bir yanıtı yok. Daha yararlı soru şudur: hangi asistan benim belirli görevimi daha iyi çözüyor?" },
        { type: "h", text: "Önce görevi belirleyin" },
        { type: "ul", items: [
          "Kod yazmak ve hata bulmak: uzun kodu anlama, açıklama ve düzeltme becerisi önemlidir. Önerilen kodu her zaman kendiniz çalıştırıp test edin.",
          "Metin yazmak ve düzenlemek: üsluba, doğruluğa ve dilin doğallığına dikkat edin. Türkçe, Azerbaycanca, Arapça ve Rusça sonuçlar modeller arasında farklı olabilir.",
          "Çeviri: aynı metni iki farklı asistana çevirtip sonuçları karşılaştırmak kaliteyi artırır.",
          "Araştırma: kaynak gösteren ve web araması yapan modlar yararlıdır, ancak kaynakları kendiniz açıp kontrol edin.",
        ] },
        { type: "h", text: "Basit bir karşılaştırma yöntemi" },
        { type: "p", text: "Gerçek işinizden 3–5 görev seçin: örneğin bir fonksiyondaki hatayı bulmak, kısa bir e-posta yazmak veya bir paragrafı çevirmek. Aynı isteği birkaç asistana verin ve sonuçları doğruluk, anlaşılırlık ve hıza göre karşılaştırın. Bu, kendi işinize dayandığı için sıralama listelerinden daha güvenilirdir." },
        { type: "h", text: "Yanıtlara eleştirel yaklaşın" },
        { type: "p", text: "Büyük dil modelleri bazen yanlış bilgiyi kendinden emin şekilde verebilir; buna \"halüsinasyon\" denir. Sayıları, tarihleri, kaynakları ve kodu her zaman doğrulayın. Şifreleri, kişisel verileri veya gizli belgeleri isteğe eklemeyin." },
        { type: "h", text: "Nibras AI" },
        { type: "p", text: ["Nibras Code'un ", { t: "Nibras AI", href: "/ai" }, " asistanı soruları yanıtlamak, metin yazmak ve kodla çalışmak için tarayıcıda çalışır. Programlama öğrenmek için ", { t: "programlama derslerine", href: "/programming" }, " bakabilirsiniz."] },
      ],
      ar: [
        { type: "p", text: "هناك اليوم عدة مساعدين كبار للذكاء الاصطناعي: ChatGPT من OpenAI، وClaude من Anthropic، وGemini من Google، وGrok من xAI، وMicrosoft Copilot، وMeta AI. تحدّث كل شركة نماذجها بانتظام، لذلك لا توجد إجابة دائمة لسؤال \"أي نموذج هو الأفضل\". السؤال الأكثر فائدة هو: أي مساعد يحل مهمتي المحددة بشكل أفضل؟" },
        { type: "h", text: "ابدأ بتحديد المهمة" },
        { type: "ul", items: [
          "كتابة الكود واكتشاف الأخطاء: القدرة على فهم الكود الطويل وشرحه واقتراح إصلاحات مهمة. شغّل الكود المقترح واختبره بنفسك دائماً.",
          "كتابة النصوص وتحريرها: انتبه إلى الأسلوب والدقة وطبيعية اللغة. قد تختلف النتائج بالعربية والتركية والأذربيجانية والروسية بين النماذج.",
          "الترجمة: طلب ترجمة النص نفسه من مساعدين مختلفين ومقارنة النتيجتين يحسّن الجودة.",
          "البحث: الأوضاع التي تذكر المصادر وتبحث في الويب مفيدة، لكن افتح المصادر وتحقق منها بنفسك.",
        ] },
        { type: "h", text: "طريقة بسيطة للمقارنة" },
        { type: "p", text: "اختر من 3 إلى 5 مهام من عملك الحقيقي، مثل إيجاد خطأ في دالة، أو كتابة بريد قصير، أو ترجمة فقرة. أعطِ الطلب نفسه لعدة مساعدين وقارن النتائج من حيث الدقة والوضوح والسرعة. هذا أكثر موثوقية من جداول الترتيب لأنه يعتمد على عملك أنت." },
        { type: "h", text: "تعامل مع الإجابات بنقد" },
        { type: "p", text: "قد تقدّم نماذج اللغة الكبيرة أحياناً معلومات خاطئة بثقة، ويُسمى ذلك \"الهلوسة\". تحقق دائماً من الأرقام والتواريخ والمصادر والكود. لا تُدخل كلمات المرور أو البيانات الشخصية أو المستندات السرية في الطلب." },
        { type: "h", text: "Nibras AI" },
        { type: "p", text: ["يعمل مساعد ", { t: "Nibras AI", href: "/ai" }, " من Nibras Code في المتصفح للإجابة عن الأسئلة وكتابة النصوص والعمل مع الكود. ولتعلّم البرمجة يمكنك الاطلاع على ", { t: "دروس البرمجة", href: "/programming" }, "."] },
      ],
      ru: [
        { type: "p", text: "Сегодня есть несколько крупных ИИ-помощников: ChatGPT от OpenAI, Claude от Anthropic, Gemini от Google, Grok от xAI, Microsoft Copilot и Meta AI. Каждая компания регулярно обновляет свои модели, поэтому у вопроса «какая модель лучшая» нет постоянного ответа. Полезнее спросить: какой помощник лучше решает мою конкретную задачу?" },
        { type: "h", text: "Сначала определите задачу" },
        { type: "ul", items: [
          "Написание кода и поиск ошибок: важна способность понимать, объяснять и исправлять длинный код. Предложенный код всегда запускайте и проверяйте сами.",
          "Написание и редактирование текста: обращайте внимание на стиль, точность и естественность языка. Результаты на русском, азербайджанском, турецком и арабском могут отличаться между моделями.",
          "Перевод: если дать один и тот же текст двум разным помощникам и сравнить результаты, качество будет выше.",
          "Поиск информации: режимы с указанием источников и веб-поиском полезны, но источники открывайте и проверяйте сами.",
        ] },
        { type: "h", text: "Простой способ сравнения" },
        { type: "p", text: "Выберите 3–5 задач из своей реальной работы: например, найти ошибку в функции, написать короткое письмо или перевести абзац. Дайте один и тот же запрос нескольким помощникам и сравните результаты по точности, ясности и скорости. Это надёжнее таблиц рейтингов, потому что основано на вашей работе." },
        { type: "h", text: "Относитесь к ответам критически" },
        { type: "p", text: "Большие языковые модели иногда уверенно сообщают неверную информацию — это называют «галлюцинацией». Всегда проверяйте числа, даты, источники и код. Не вставляйте в запрос пароли, личные данные или конфиденциальные документы." },
        { type: "h", text: "Nibras AI" },
        { type: "p", text: ["Помощник ", { t: "Nibras AI", href: "/ai" }, " от Nibras Code работает в браузере: отвечает на вопросы, пишет тексты и помогает с кодом. Для изучения программирования смотрите ", { t: "уроки программирования", href: "/programming" }, "."] },
      ],
    },
  },
  {
    slug: "sunii-intellekt-aletleri-telefon-ve-brauzer",
    date: "2026-12-18",
    category: AI,
    title: {
      az: "Süni intellekt alətlərindən telefonda və brauzerdə səmərəli istifadə",
      en: "How to use AI tools productively on your phone and in the browser",
      tr: "Yapay zekâ araçlarını telefonda ve tarayıcıda verimli kullanmak",
      ar: "كيف تستخدم أدوات الذكاء الاصطناعي بإنتاجية على الهاتف والمتصفح",
      ru: "Как продуктивно пользоваться ИИ-инструментами на телефоне и в браузере",
    },
    excerpt: {
      az: "Dəqiq sorğu yazmaq, konteksti vermək, nəticəni mərhələ-mərhələ yaxşılaşdırmaq: AI köməkçisindən daha yaxşı nəticə almaq üçün sadə vərdişlər.",
      en: "Write precise prompts, give context, improve the result step by step: simple habits for getting better results from an AI assistant.",
      tr: "Net istek yazmak, bağlam vermek, sonucu adım adım iyileştirmek: yapay zekâ asistanından daha iyi sonuç almak için basit alışkanlıklar.",
      ar: "اكتب طلبات دقيقة، وقدّم السياق، وحسّن النتيجة خطوة بخطوة: عادات بسيطة للحصول على نتائج أفضل من مساعد الذكاء الاصطناعي.",
      ru: "Точные запросы, контекст, пошаговое улучшение результата: простые привычки, чтобы получать от ИИ-помощника лучший результат.",
    },
    description: {
      az: "Telefonda və brauzerdə süni intellektdən səmərəli istifadə: yaxşı sorğu yazmaq, nümunə vermək, nəticəni yoxlamaq və məxfiliyi qorumaq.",
      en: "Using AI productively on mobile and web: writing good prompts, giving examples, checking results and protecting privacy.",
      tr: "Telefonda ve webde yapay zekâyı verimli kullanmak: iyi istek yazmak, örnek vermek, sonucu kontrol etmek ve gizliliği korumak.",
      ar: "استخدام الذكاء الاصطناعي بإنتاجية على الهاتف والويب: كتابة طلبات جيدة وتقديم أمثلة والتحقق من النتائج وحماية الخصوصية.",
      ru: "Продуктивное использование ИИ на телефоне и в браузере: хорошие запросы, примеры, проверка результата и защита конфиденциальности.",
    },
    body: {
      az: [
        { type: "p", text: "Süni intellekt köməkçilərinin çoxu həm telefon tətbiqində, həm də brauzerdə işləyir. Nəticənin keyfiyyəti çox vaxt modeldən deyil, sorğunun necə yazılmasından asılıdır." },
        { type: "h", text: "Yaxşı sorğunun 4 qaydası" },
        { type: "ul", items: [
          "Məqsədi dəqiq deyin: \"bu mətni qısalt\" əvəzinə \"bu mətni 3 cümləyə qısalt, əsas rəqəmləri saxla\".",
          "Kontekst verin: kim üçün yazılır, hansı dildə və hansı üslubda olmalıdır.",
          "Formatı göstərin: siyahı, cədvəl, addımlar və ya qısa cavab.",
          "Nümunə verin: bəyəndiyiniz bir nümunə nəticəni xeyli yaxşılaşdırır.",
        ] },
        { type: "h", text: "Mərhələ-mərhələ yaxşılaşdırın" },
        { type: "p", text: "İlk cavab son cavab deyil. \"Daha qısa yaz\", \"daha rəsmi üslubda\", \"ikinci bəndi izah et\" kimi dəqiqləşdirmələr eyni söhbət daxilində nəticəni yaxşılaşdırır. Uzun işi kiçik hissələrə bölmək də kömək edir." },
        { type: "h", text: "Telefonda rahat iş" },
        { type: "p", text: "Telefonda uzun mətn yazmaq çətindirsə, səsli daxiletmədən istifadə edin və sonra mətni yoxlayın. Hazır cavabı qeyd tətbiqinə köçürüb saxlayın — məsələn, məlumatları yalnız cihazda saxlayan Nibras Note-a." },
        { type: "h", text: "Məxfilik" },
        { type: "p", text: ["Şəxsi məlumatları, şifrələri və məxfi sənədləri AI xidmətlərinə göndərməyin. Gündəlik suallar və kod üçün ", { t: "Nibras AI", href: "/ai" }, "-dan istifadə edə bilərsiniz."] },
      ],
      en: [
        { type: "p", text: "Most AI assistants work both in a phone app and in the browser. The quality of the result often depends less on the model than on how the prompt is written." },
        { type: "h", text: "4 rules for a good prompt" },
        { type: "ul", items: [
          "State the goal precisely: instead of \"shorten this text\", write \"shorten this text to 3 sentences and keep the key numbers\".",
          "Give context: who it is for, and in which language and style it should be written.",
          "Specify the format: a list, a table, steps or a short answer.",
          "Give an example: one sample you like improves the result noticeably.",
        ] },
        { type: "h", text: "Improve step by step" },
        { type: "p", text: "The first answer is not the final one. Follow-ups like \"make it shorter\", \"use a more formal tone\" or \"explain the second point\" improve the result within the same conversation. Breaking long work into small parts also helps." },
        { type: "h", text: "Working comfortably on a phone" },
        { type: "p", text: "If typing long text on a phone is hard, use voice input and then check the text. Copy useful answers into a notes app — for example Nibras Note, which keeps data only on your device." },
        { type: "h", text: "Privacy" },
        { type: "p", text: ["Do not send personal data, passwords or confidential documents to AI services. For everyday questions and code you can use ", { t: "Nibras AI", href: "/ai" }, "."] },
      ],
      tr: [
        { type: "p", text: "Yapay zekâ asistanlarının çoğu hem telefon uygulamasında hem de tarayıcıda çalışır. Sonucun kalitesi çoğu zaman modelden çok isteğin nasıl yazıldığına bağlıdır." },
        { type: "h", text: "İyi bir isteğin 4 kuralı" },
        { type: "ul", items: [
          "Amacı net söyleyin: \"bu metni kısalt\" yerine \"bu metni 3 cümleye kısalt, önemli sayıları koru\".",
          "Bağlam verin: kimin için yazıldığı, hangi dilde ve hangi üslupta olması gerektiği.",
          "Biçimi belirtin: liste, tablo, adımlar veya kısa yanıt.",
          "Örnek verin: beğendiğiniz bir örnek sonucu belirgin şekilde iyileştirir.",
        ] },
        { type: "h", text: "Adım adım iyileştirin" },
        { type: "p", text: "İlk yanıt son yanıt değildir. \"Daha kısa yaz\", \"daha resmi bir üslupla\", \"ikinci maddeyi açıkla\" gibi ek istekler aynı sohbet içinde sonucu iyileştirir. Uzun işi küçük parçalara bölmek de yardımcı olur." },
        { type: "h", text: "Telefonda rahat çalışma" },
        { type: "p", text: "Telefonda uzun metin yazmak zorsa sesli girişi kullanın ve sonra metni kontrol edin. Yararlı yanıtları bir not uygulamasına kopyalayın — örneğin verileri yalnızca cihazınızda tutan Nibras Note'a." },
        { type: "h", text: "Gizlilik" },
        { type: "p", text: ["Kişisel verileri, şifreleri ve gizli belgeleri yapay zekâ hizmetlerine göndermeyin. Günlük sorular ve kod için ", { t: "Nibras AI", href: "/ai" }, " kullanabilirsiniz."] },
      ],
      ar: [
        { type: "p", text: "يعمل معظم مساعدي الذكاء الاصطناعي في تطبيق الهاتف وفي المتصفح. وغالباً لا تعتمد جودة النتيجة على النموذج بقدر ما تعتمد على طريقة كتابة الطلب." },
        { type: "h", text: "4 قواعد لطلب جيد" },
        { type: "ul", items: [
          "حدّد الهدف بدقة: بدلاً من \"اختصر هذا النص\" اكتب \"اختصر هذا النص إلى 3 جمل واحتفظ بالأرقام المهمة\".",
          "قدّم السياق: لمن يُكتب، وبأي لغة وأسلوب.",
          "حدّد الشكل: قائمة أو جدول أو خطوات أو إجابة قصيرة.",
          "قدّم مثالاً: مثال واحد يعجبك يحسّن النتيجة بشكل ملحوظ.",
        ] },
        { type: "h", text: "حسّن النتيجة خطوة بخطوة" },
        { type: "p", text: "الإجابة الأولى ليست نهائية. الطلبات الإضافية مثل \"اكتبه أقصر\" أو \"بأسلوب أكثر رسمية\" أو \"اشرح النقطة الثانية\" تحسّن النتيجة داخل المحادثة نفسها. ويساعد أيضاً تقسيم العمل الطويل إلى أجزاء صغيرة." },
        { type: "h", text: "عمل مريح على الهاتف" },
        { type: "p", text: "إذا كانت كتابة نص طويل على الهاتف صعبة، استخدم الإدخال الصوتي ثم راجع النص. انسخ الإجابات المفيدة إلى تطبيق ملاحظات، مثل Nibras Note الذي يحتفظ بالبيانات على جهازك فقط." },
        { type: "h", text: "الخصوصية" },
        { type: "p", text: ["لا ترسل البيانات الشخصية أو كلمات المرور أو المستندات السرية إلى خدمات الذكاء الاصطناعي. وللأسئلة اليومية والكود يمكنك استخدام ", { t: "Nibras AI", href: "/ai" }, "."] },
      ],
      ru: [
        { type: "p", text: "Большинство ИИ-помощников работают и в приложении на телефоне, и в браузере. Качество результата часто зависит не столько от модели, сколько от того, как составлен запрос." },
        { type: "h", text: "4 правила хорошего запроса" },
        { type: "ul", items: [
          "Точно формулируйте цель: вместо «сократи этот текст» напишите «сократи этот текст до 3 предложений и сохрани основные цифры».",
          "Давайте контекст: для кого пишется текст, на каком языке и в каком стиле.",
          "Указывайте формат: список, таблица, шаги или короткий ответ.",
          "Приводите пример: один образец, который вам нравится, заметно улучшает результат.",
        ] },
        { type: "h", text: "Улучшайте шаг за шагом" },
        { type: "p", text: "Первый ответ — не окончательный. Уточнения вроде «сделай короче», «более официальным тоном» или «объясни второй пункт» улучшают результат в том же диалоге. Длинную работу полезно разбить на небольшие части." },
        { type: "h", text: "Удобная работа на телефоне" },
        { type: "p", text: "Если набирать длинный текст на телефоне трудно, используйте голосовой ввод и затем проверьте текст. Полезные ответы копируйте в приложение для заметок — например, в Nibras Note, который хранит данные только на устройстве." },
        { type: "h", text: "Конфиденциальность" },
        { type: "p", text: ["Не отправляйте в ИИ-сервисы личные данные, пароли и конфиденциальные документы. Для повседневных вопросов и кода можно использовать ", { t: "Nibras AI", href: "/ai" }, "."] },
      ],
    },
  },
  {
    slug: "oflayn-quran-ve-ereb-dili-tetbiqleri",
    date: "2026-12-16",
    category: GUIDE,
    title: {
      az: "Oflayn Quran oxumaq və ərəb dili öyrənmək üçün tətbiqlər: qısa bələdçi",
      en: "Apps for offline Quran reading and learning Arabic: a short guide",
      tr: "Çevrimdışı Kur'an okumak ve Arapça öğrenmek için uygulamalar: kısa rehber",
      ar: "تطبيقات لقراءة القرآن دون إنترنت وتعلّم العربية: دليل مختصر",
      ru: "Приложения для чтения Корана офлайн и изучения арабского: краткое руководство",
    },
    excerpt: {
      az: "İnternetsiz Quran oxumaq və ərəb dilini addım-addım öyrənmək üçün nələrə diqqət etmək lazımdır — və Nibras Code-un Mushafuk və Nibras Arabic tətbiqləri.",
      en: "What to look for when reading the Quran offline and learning Arabic step by step — and Nibras Code's Mushafuk and Nibras Arabic apps.",
      tr: "İnternetsiz Kur'an okurken ve Arapçayı adım adım öğrenirken nelere dikkat etmeli — ve Nibras Code'un Mushafuk ile Nibras Arabic uygulamaları.",
      ar: "ما الذي يجب الانتباه إليه عند قراءة القرآن دون إنترنت وتعلّم العربية خطوة بخطوة — وتطبيقا Mushafuk وNibras Arabic من Nibras Code.",
      ru: "На что обратить внимание при чтении Корана без интернета и пошаговом изучении арабского — и приложения Mushafuk и Nibras Arabic от Nibras Code.",
    },
    description: {
      az: "Oflayn Quran oxuyucusu və ərəb dili öyrənmə tətbiqi seçmək üçün bələdçi: Mushafuk – Quran, Quran Tərcümə və Nibras Arabic haqqında.",
      en: "A guide to choosing an offline Quran reader and an Arabic learning app: about Mushafuk – Quran, Quran Translation and Nibras Arabic.",
      tr: "Çevrimdışı Kur'an okuyucu ve Arapça öğrenme uygulaması seçme rehberi: Mushafuk – Quran, Kur'an Tercümesi ve Nibras Arabic hakkında.",
      ar: "دليل لاختيار قارئ قرآن يعمل دون إنترنت وتطبيق لتعلّم العربية: عن Mushafuk – Quran وترجمة القرآن وNibras Arabic.",
      ru: "Руководство по выбору офлайн-читалки Корана и приложения для арабского: о Mushafuk – Quran, переводе Корана и Nibras Arabic.",
    },
    body: {
      az: [
        { type: "p", text: "Quranı telefonda oxumaq rahatdır, amma internet həmişə olmur — səfərdə, məsciddə və ya zəif şəbəkədə. Ona görə oflayn işləyən tətbiq seçmək vacibdir." },
        { type: "h", text: "Quran tətbiqində nələrə baxmaq lazımdır" },
        { type: "ul", items: [
          "Mətn internetsiz açılırmı.",
          "Oxunuşu rahatlaşdıran aydın şrift və səhifə görünüşü.",
          "Tərcümə və təfsir imkanı.",
          "Məxfilik: tətbiq lazımsız icazə və ya hesab tələb etməməlidir.",
        ] },
        { type: "h", text: "Mushafuk – Quran" },
        { type: "p", text: ["", { t: "Mushafuk – Quran", href: "/apps/mushafuk" }, " istəyə bağlı, cihazda işləyən oxunuş yoxlaması olan Quran oxuyucusudur. Google Play və Huawei AppGallery-də mövcuddur. Tərcümə üçün ", { t: "Quran Tərcümə", href: "/apps/nibras-tercume" }, " tətbiqi Huawei AppGallery-də var."] },
        { type: "h", text: "Ərəb dilini öyrənmək" },
        { type: "p", text: "Ərəb dilini öyrənməyə əlifbadan başlamaq, sonra hərəkələri və söz ehtiyatını addım-addım artırmaq daha asandır. Qısa, müntəzəm təkrar uzun, amma nadir dərslərdən daha faydalıdır." },
        { type: "p", text: ["", { t: "Nibras Arabic", href: "/apps/nibras-arabic" }, " ərəb dilini öyrənmək üçün hazırlanıb və Google Play-də 5,0 reytinqə malikdir (AZ siyahısı, 20 dekabr 2026). O, həm də Huawei AppGallery-də mövcuddur. Əlifba və hərflər haqqında ", { t: "bələdçilərə", href: "/guides" }, " də baxa bilərsiniz."] },
      ],
      en: [
        { type: "p", text: "Reading the Quran on a phone is convenient, but the internet is not always available — while travelling, in a mosque or on a weak network. That is why choosing an app that works offline matters." },
        { type: "h", text: "What to look for in a Quran app" },
        { type: "ul", items: [
          "Whether the text opens without internet.",
          "A clear font and page view that make reading comfortable.",
          "Translation and tafsir options.",
          "Privacy: the app should not require unnecessary permissions or an account.",
        ] },
        { type: "h", text: "Mushafuk – Quran" },
        { type: "p", text: ["", { t: "Mushafuk – Quran", href: "/apps/mushafuk" }, " is a Quran reader with an optional on-device recitation check. It is available on Google Play and Huawei AppGallery. For translation, the ", { t: "Quran Translation", href: "/apps/nibras-tercume" }, " app is available on Huawei AppGallery."] },
        { type: "h", text: "Learning Arabic" },
        { type: "p", text: "It is easier to start learning Arabic with the alphabet, then build up the vowel marks and vocabulary step by step. Short, regular review helps more than long but rare lessons." },
        { type: "p", text: ["", { t: "Nibras Arabic", href: "/apps/nibras-arabic" }, " is made for learning Arabic and has a 5.0 rating on Google Play (AZ listing, 20 December 2026). It is also available on Huawei AppGallery. You can also read our ", { t: "guides", href: "/guides" }, " about the alphabet and letters."] },
      ],
      tr: [
        { type: "p", text: "Kur'an'ı telefonda okumak kolaydır, ancak internet her zaman olmaz — yolculukta, camide veya zayıf ağda. Bu yüzden çevrimdışı çalışan bir uygulama seçmek önemlidir." },
        { type: "h", text: "Bir Kur'an uygulamasında nelere bakmalı" },
        { type: "ul", items: [
          "Metin internet olmadan açılıyor mu.",
          "Okumayı kolaylaştıran net bir yazı tipi ve sayfa görünümü.",
          "Meal ve tefsir imkânı.",
          "Gizlilik: uygulama gereksiz izin veya hesap istememeli.",
        ] },
        { type: "h", text: "Mushafuk – Quran" },
        { type: "p", text: ["", { t: "Mushafuk – Quran", href: "/apps/mushafuk" }, ", isteğe bağlı, cihazda çalışan kıraat denetimi olan bir Kur'an okuyucudur. Google Play ve Huawei AppGallery'de mevcuttur. Meal için ", { t: "Kur'an Tercümesi", href: "/apps/nibras-tercume" }, " uygulaması Huawei AppGallery'de bulunur."] },
        { type: "h", text: "Arapça öğrenmek" },
        { type: "p", text: "Arapça öğrenmeye alfabeyle başlamak, sonra harekeleri ve kelime dağarcığını adım adım artırmak daha kolaydır. Kısa ve düzenli tekrar, uzun ama seyrek derslerden daha yararlıdır." },
        { type: "p", text: ["", { t: "Nibras Arabic", href: "/apps/nibras-arabic" }, " Arapça öğrenmek için hazırlanmıştır ve Google Play'de 5,0 puana sahiptir (AZ listesi, 20 Aralık 2026). Huawei AppGallery'de de mevcuttur. Alfabe ve harfler hakkında ", { t: "rehberlerimize", href: "/guides" }, " de bakabilirsiniz."] },
      ],
      ar: [
        { type: "p", text: "قراءة القرآن على الهاتف مريحة، لكن الإنترنت لا يتوفر دائماً — في السفر أو في المسجد أو عند ضعف الشبكة. لذلك من المهم اختيار تطبيق يعمل دون إنترنت." },
        { type: "h", text: "ما الذي يجب مراعاته في تطبيق القرآن" },
        { type: "ul", items: [
          "هل يفتح النص دون إنترنت.",
          "خط واضح وعرض صفحات مريح للقراءة.",
          "إمكانية الترجمة والتفسير.",
          "الخصوصية: يجب ألا يطلب التطبيق أذونات غير ضرورية أو حساباً.",
        ] },
        { type: "h", text: "Mushafuk – Quran" },
        { type: "p", text: ["", { t: "Mushafuk – Quran", href: "/apps/mushafuk" }, " قارئ للقرآن مع فحص تلاوة اختياري يعمل على الجهاز. وهو متاح على Google Play وHuawei AppGallery. وللترجمة يتوفر تطبيق ", { t: "ترجمة القرآن", href: "/apps/nibras-tercume" }, " على Huawei AppGallery."] },
        { type: "h", text: "تعلّم اللغة العربية" },
        { type: "p", text: "من الأسهل بدء تعلّم العربية بالأبجدية، ثم تطوير الحركات والمفردات خطوة بخطوة. المراجعة القصيرة والمنتظمة أنفع من الدروس الطويلة المتباعدة." },
        { type: "p", text: ["", { t: "Nibras Arabic", href: "/apps/nibras-arabic" }, " مصمم لتعلّم العربية ويحمل تقييم 5.0 على Google Play (القائمة الأذربيجانية، 20 ديسمبر 2026). وهو متاح أيضاً على Huawei AppGallery. ويمكنك أيضاً قراءة ", { t: "أدلتنا", href: "/guides" }, " عن الأبجدية والحروف."] },
      ],
      ru: [
        { type: "p", text: "Читать Коран на телефоне удобно, но интернет есть не всегда — в поездке, в мечети или при слабой сети. Поэтому важно выбрать приложение, которое работает офлайн." },
        { type: "h", text: "На что смотреть в приложении для Корана" },
        { type: "ul", items: [
          "Открывается ли текст без интернета.",
          "Чёткий шрифт и удобный вид страниц.",
          "Возможность перевода и тафсира.",
          "Конфиденциальность: приложение не должно требовать лишних разрешений или аккаунта.",
        ] },
        { type: "h", text: "Mushafuk – Quran" },
        { type: "p", text: ["", { t: "Mushafuk – Quran", href: "/apps/mushafuk" }, " — читалка Корана с необязательной проверкой чтения, которая работает на устройстве. Доступна в Google Play и Huawei AppGallery. Для перевода есть приложение ", { t: "Перевод Корана", href: "/apps/nibras-tercume" }, " в Huawei AppGallery."] },
        { type: "h", text: "Изучение арабского языка" },
        { type: "p", text: "Изучать арабский проще начинать с алфавита, а затем шаг за шагом осваивать огласовки и словарь. Короткое регулярное повторение полезнее длинных, но редких занятий." },
        { type: "p", text: ["", { t: "Nibras Arabic", href: "/apps/nibras-arabic" }, " создано для изучения арабского и имеет рейтинг 5,0 в Google Play (азербайджанская версия страницы, 20 декабря 2026). Также доступно в Huawei AppGallery. Об алфавите и буквах можно прочитать в наших ", { t: "руководствах", href: "/guides" }, "."] },
      ],
    },
  },
  {
    slug: "pdf-ve-veb-mehsuldarliq-aletleri",
    date: "2026-12-14",
    category: TOOLS,
    title: {
      az: "PDF və veb məhsuldarlıq alətləri bir yerdə",
      en: "PDF and web productivity tools in one place",
      tr: "PDF ve web verimlilik araçları tek yerde",
      ar: "أدوات PDF والإنتاجية على الويب في مكان واحد",
      ru: "PDF и веб-инструменты для продуктивности в одном месте",
    },
    excerpt: {
      az: "PDF birləşdirmək, sıxışdırmaq, şəklə çevirmək, QR kod yaratmaq: brauzerdə işləyən və faylları serverə göndərməyən alətlər haqqında.",
      en: "Merge, compress and convert PDFs, create QR codes: about tools that run in the browser and do not upload your files to a server.",
      tr: "PDF birleştirme, sıkıştırma, dönüştürme, QR kod oluşturma: tarayıcıda çalışan ve dosyaları sunucuya göndermeyen araçlar hakkında.",
      ar: "دمج ملفات PDF وضغطها وتحويلها وإنشاء رموز QR: عن أدوات تعمل في المتصفح ولا ترفع ملفاتك إلى خادم.",
      ru: "Объединение, сжатие и конвертация PDF, создание QR-кодов: об инструментах, которые работают в браузере и не загружают файлы на сервер.",
    },
    description: {
      az: "Nibras Code-un brauzerdə işləyən PDF, şəkil, video və QR alətləri: fayllar cihazda qalır, quraşdırma və hesab tələb olunmur.",
      en: "Nibras Code's browser-based PDF, image, video and QR tools: files stay on your device, with no installation and no account.",
      tr: "Nibras Code'un tarayıcıda çalışan PDF, görsel, video ve QR araçları: dosyalar cihazda kalır, kurulum ve hesap gerekmez.",
      ar: "أدوات PDF والصور والفيديو وQR من Nibras Code التي تعمل في المتصفح: تبقى الملفات على جهازك دون تثبيت أو حساب.",
      ru: "Работающие в браузере инструменты PDF, изображений, видео и QR от Nibras Code: файлы остаются на устройстве, без установки и аккаунта.",
    },
    body: {
      az: [
        { type: "p", text: "Gündəlik işdə PDF faylları birləşdirmək, ölçüsünü azaltmaq və ya şəkli çevirmək tez-tez lazım olur. Bunun üçün proqram quraşdırmaq və ya faylı naməlum sayta yükləmək həmişə rahat və ya təhlükəsiz deyil." },
        { type: "h", text: "Brauzerdə işləyən alətlər" },
        { type: "p", text: ["Nibras Code-un ", { t: "PDF alətləri", href: "/pdf" }, " brauzerdə işləyir: birləşdirmək, bölmək, sıxışdırmaq, şəkildən PDF, PDF-dən şəkil və Word, OCR, parol və imza kimi əməliyyatlar var. Fayllar cihazınızda emal olunur və serverə yüklənmir."] },
        { type: "ul", items: [
          [{ t: "Şəkil alətləri", href: "/image" }, ": ölçüsünü dəyişmək, sıxışdırmaq və formatı çevirmək."],
          [{ t: "QR alətləri", href: "/qr" }, ": link, Wi-Fi və vizit kartı üçün QR kod yaratmaq və skan etmək."],
          [{ t: "Video alətləri", href: "/video" }, ": videonu cihazda emal etmək."],
          [{ t: "Bütün alətlər", href: "/tools" }, ": alətlərin tam siyahısı."],
        ] },
        { type: "h", text: "Telefonda tətbiqlər" },
        { type: "p", text: ["Telefonda işləmək üçün ", { t: "Nibras PDF", href: "/apps/nibras-pdf" }, " (Google Play) və ", { t: "PDF Reader & Editor – Nibras", href: "/apps/nibras-office" }, " (Huawei AppGallery) tətbiqləri var. Planlaşdırma üçün isə ", { t: "Nibras Plans", href: "/apps/nibras-plans" }, " istifadə oluna bilər."] },
        { type: "h", text: "Məsləhət" },
        { type: "p", text: "Vacib sənədi dəyişməzdən əvvəl onun surətini saxlayın və nəticəni yoxlayın — xüsusilə sıxışdırma və çevirmə əməliyyatlarından sonra." },
      ],
      en: [
        { type: "p", text: "In everyday work you often need to merge PDF files, reduce their size or convert an image. Installing a program or uploading the file to an unknown website is not always convenient or safe." },
        { type: "h", text: "Tools that run in the browser" },
        { type: "p", text: ["Nibras Code's ", { t: "PDF tools", href: "/pdf" }, " run in the browser: merging, splitting, compressing, images to PDF, PDF to image and Word, OCR, passwords and signatures. Files are processed on your device and are not uploaded to a server."] },
        { type: "ul", items: [
          [{ t: "Image tools", href: "/image" }, ": resize, compress and convert formats."],
          [{ t: "QR tools", href: "/qr" }, ": create and scan QR codes for links, Wi-Fi and contact cards."],
          [{ t: "Video tools", href: "/video" }, ": process video on your device."],
          [{ t: "All tools", href: "/tools" }, ": the full list of tools."],
        ] },
        { type: "h", text: "Apps for your phone" },
        { type: "p", text: ["For working on a phone there are ", { t: "Nibras PDF", href: "/apps/nibras-pdf" }, " (Google Play) and ", { t: "PDF Reader & Editor – Nibras", href: "/apps/nibras-office" }, " (Huawei AppGallery). For planning you can use ", { t: "Nibras Plans", href: "/apps/nibras-plans" }, "."] },
        { type: "h", text: "Tip" },
        { type: "p", text: "Before changing an important document, keep a copy and check the result — especially after compressing or converting." },
      ],
      tr: [
        { type: "p", text: "Günlük işte PDF dosyalarını birleştirmek, boyutunu küçültmek veya bir görseli dönüştürmek sık gerekir. Bunun için program kurmak veya dosyayı bilinmeyen bir siteye yüklemek her zaman kolay ya da güvenli değildir." },
        { type: "h", text: "Tarayıcıda çalışan araçlar" },
        { type: "p", text: ["Nibras Code'un ", { t: "PDF araçları", href: "/pdf" }, " tarayıcıda çalışır: birleştirme, bölme, sıkıştırma, görselden PDF, PDF'den görsel ve Word, OCR, parola ve imza gibi işlemler vardır. Dosyalar cihazınızda işlenir ve sunucuya yüklenmez."] },
        { type: "ul", items: [
          [{ t: "Görsel araçları", href: "/image" }, ": boyutlandırma, sıkıştırma ve biçim dönüştürme."],
          [{ t: "QR araçları", href: "/qr" }, ": bağlantı, Wi-Fi ve kartvizit için QR kod oluşturma ve tarama."],
          [{ t: "Video araçları", href: "/video" }, ": videoyu cihazda işleme."],
          [{ t: "Tüm araçlar", href: "/tools" }, ": araçların tam listesi."],
        ] },
        { type: "h", text: "Telefon için uygulamalar" },
        { type: "p", text: ["Telefonda çalışmak için ", { t: "Nibras PDF", href: "/apps/nibras-pdf" }, " (Google Play) ve ", { t: "PDF Reader & Editor – Nibras", href: "/apps/nibras-office" }, " (Huawei AppGallery) uygulamaları vardır. Planlama için ", { t: "Nibras Plans", href: "/apps/nibras-plans" }, " kullanılabilir."] },
        { type: "h", text: "İpucu" },
        { type: "p", text: "Önemli bir belgeyi değiştirmeden önce bir kopyasını saklayın ve sonucu kontrol edin — özellikle sıkıştırma ve dönüştürmeden sonra." },
      ],
      ar: [
        { type: "p", text: "في العمل اليومي كثيراً ما تحتاج إلى دمج ملفات PDF أو تقليل حجمها أو تحويل صورة. وليس تثبيت برنامج أو رفع الملف إلى موقع غير معروف أمراً مريحاً أو آمناً دائماً." },
        { type: "h", text: "أدوات تعمل في المتصفح" },
        { type: "p", text: ["تعمل ", { t: "أدوات PDF", href: "/pdf" }, " من Nibras Code في المتصفح: الدمج والتقسيم والضغط والتحويل من صور إلى PDF ومن PDF إلى صور وWord، والتعرف الضوئي على الحروف وكلمة المرور والتوقيع. تُعالج الملفات على جهازك ولا تُرفع إلى خادم."] },
        { type: "ul", items: [
          [{ t: "أدوات الصور", href: "/image" }, ": تغيير الحجم والضغط وتحويل الصيغ."],
          [{ t: "أدوات QR", href: "/qr" }, ": إنشاء رموز QR للروابط وWi-Fi وبطاقات التعريف ومسحها."],
          [{ t: "أدوات الفيديو", href: "/video" }, ": معالجة الفيديو على جهازك."],
          [{ t: "كل الأدوات", href: "/tools" }, ": القائمة الكاملة للأدوات."],
        ] },
        { type: "h", text: "تطبيقات للهاتف" },
        { type: "p", text: ["للعمل على الهاتف يوجد ", { t: "Nibras PDF", href: "/apps/nibras-pdf" }, " (Google Play) و", { t: "PDF Reader & Editor – Nibras", href: "/apps/nibras-office" }, " (Huawei AppGallery). وللتخطيط يمكن استخدام ", { t: "Nibras Plans", href: "/apps/nibras-plans" }, "."] },
        { type: "h", text: "نصيحة" },
        { type: "p", text: "قبل تعديل مستند مهم احتفظ بنسخة منه وتحقق من النتيجة، خاصة بعد الضغط أو التحويل." },
      ],
      ru: [
        { type: "p", text: "В повседневной работе часто нужно объединить PDF-файлы, уменьшить их размер или конвертировать изображение. Устанавливать программу или загружать файл на незнакомый сайт не всегда удобно и безопасно." },
        { type: "h", text: "Инструменты, работающие в браузере" },
        { type: "p", text: ["", { t: "PDF-инструменты", href: "/pdf" }, " Nibras Code работают в браузере: объединение, разделение, сжатие, изображения в PDF, PDF в изображения и Word, OCR, пароль и подпись. Файлы обрабатываются на вашем устройстве и не загружаются на сервер."] },
        { type: "ul", items: [
          [{ t: "Инструменты для изображений", href: "/image" }, ": изменение размера, сжатие и конвертация форматов."],
          [{ t: "QR-инструменты", href: "/qr" }, ": создание и сканирование QR-кодов для ссылок, Wi-Fi и визиток."],
          [{ t: "Видеоинструменты", href: "/video" }, ": обработка видео на устройстве."],
          [{ t: "Все инструменты", href: "/tools" }, ": полный список инструментов."],
        ] },
        { type: "h", text: "Приложения для телефона" },
        { type: "p", text: ["Для работы на телефоне есть ", { t: "Nibras PDF", href: "/apps/nibras-pdf" }, " (Google Play) и ", { t: "PDF Reader & Editor – Nibras", href: "/apps/nibras-office" }, " (Huawei AppGallery). Для планирования можно использовать ", { t: "Nibras Plans", href: "/apps/nibras-plans" }, "."] },
        { type: "h", text: "Совет" },
        { type: "p", text: "Перед изменением важного документа сохраните его копию и проверьте результат — особенно после сжатия или конвертации." },
      ],
    },
  },
];

/** Newest first. */
export function sortedArticles(): Article[] {
  return [...ARTICLES].sort((a, b) => (a.updated ?? a.date) < (b.updated ?? b.date) ? 1 : -1);
}

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function articlesPath(lang: Lang): string {
  return lang === "az" ? "/articles" : `/${lang}/articles`;
}

export function articlePath(lang: Lang, slug: string): string {
  return `${articlesPath(lang)}/${slug}`;
}

/** Deterministic date text (same on server and client, avoids hydration mismatches from Intl locale data). */
const MONTHS: Record<Lang, readonly string[]> = {
  az: ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avq", "sen", "okt", "noy", "dek"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  tr: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
  ru: ["янв.", "февр.", "мар.", "апр.", "мая", "июн.", "июл.", "авг.", "сент.", "окт.", "нояб.", "дек."],
};

export function formatArticleDate(iso: string, lang: Lang): string {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[lang][(m || 1) - 1] ?? "";
  return `${d} ${month} ${y}`;
}

export const ARTICLES_UI = {
  latest: { az: "Son məqalələr", en: "Latest Articles", tr: "Son Makaleler", ar: "أحدث المقالات", ru: "Последние статьи" },
  all: { az: "Məqalələr", en: "Articles", tr: "Makaleler", ar: "المقالات", ru: "Статьи" },
  allLead: {
    az: "Süni intellekt, tətbiqlər və alətlər haqqında qısa və faydalı məqalələr.",
    en: "Short, useful articles about AI, apps and tools.",
    tr: "Yapay zekâ, uygulamalar ve araçlar hakkında kısa ve yararlı makaleler.",
    ar: "مقالات قصيرة ومفيدة عن الذكاء الاصطناعي والتطبيقات والأدوات.",
    ru: "Короткие полезные статьи об ИИ, приложениях и инструментах.",
  },
  seeAll: { az: "Hamısı", en: "See All", tr: "Tümü", ar: "عرض الكل", ru: "Все" },
  readMore: { az: "Oxu", en: "Read", tr: "Oku", ar: "اقرأ", ru: "Читать" },
  back: { az: "Ana səhifə", en: "Home", tr: "Ana sayfa", ar: "الرئيسية", ru: "Главная" },
  more: { az: "Digər məqalələr", en: "More articles", tr: "Diğer makaleler", ar: "مقالات أخرى", ru: "Другие статьи" },
} satisfies Record<string, L>;
