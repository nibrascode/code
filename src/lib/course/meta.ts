import type { Lang } from "@/lib/i18n";

/** Sync metadata for the Python and HTML courses. Lesson bodies are lazy-loaded (see load.ts). */
export type L5 = Record<Lang, string>;
export const l5 = (az: string, en: string, tr: string, ar: string, ru: string): L5 => ({ az, en, tr, ar, ru });

export type CourseKind = "python" | "html" | "javascript" | "css" | "sql";
export type SourceId = "own" | "book";

export type CoursePage = {
  slug: string;
  kind: CourseKind;
  source: SourceId;
  /** key of the lazy content file (data/<source>-<file>.json) or own content id */
  file: string;
  title: L5;
  description: L5;
  keywords: L5;
};

export const HUBS: Record<CourseKind, { slug: string; title: L5; description: L5; keywords: L5; intro: L5 }> = {
  python: {
    slug: "python-kurs",
    title: l5("Python dərsləri: sıfırdan öyrən", "Python lessons: learn from scratch", "Python dersleri: sıfırdan öğren", "دروس بايثون: تعلّم من الصفر", "Уроки Python: учимся с нуля"),
    description: l5(
      "Python-u addım-addım öyrən: Nibras Code-un yazdığı dərs fəsilləri və yeni başlayanların ən çox verdiyi suallara qısa cavablar.",
      "Learn Python step by step: lesson chapters written by Nibras Code and short answers to the questions beginners ask most.",
      "Python'u adım adım öğren: Nibras Code'un yazdığı ders bölümleri ve yeni başlayanların en çok sorduğu sorulara kısa cevaplar.",
      "تعلّم بايثون خطوة بخطوة: فصول دروس كتبها Nibras Code وإجابات قصيرة عن أكثر أسئلة المبتدئين.",
      "Изучайте Python шаг за шагом: главы уроков, написанные Nibras Code, и короткие ответы на частые вопросы новичков.",
    ),
    keywords: l5("Python dərsləri, Python öyrən, Python başlanğıc", "Python lessons, learn Python, Python for beginners", "Python dersleri, Python öğren, Python başlangıç", "دروس بايثون, تعلم بايثون, بايثون للمبتدئين", "уроки Python, учить Python, Python для начинающих"),
    intro: l5(
      "İki hissə var: sual-cavab səhifələri və ardıcıl dərs fəsilləri. Hamısı Nibras Code tərəfindən yazılıb və 5 dildə mövcuddur.",
      "There are two parts: question-and-answer pages and a sequence of lesson chapters. All of it is written by Nibras Code and available in 5 languages.",
      "İki bölüm var: soru-cevap sayfaları ve ardışık ders bölümleri. Hepsi Nibras Code tarafından yazıldı ve 5 dilde mevcut.",
      "هناك قسمان: صفحات أسئلة وأجوبة وفصول دروس متسلسلة. كتبها Nibras Code كلها وهي متاحة بخمس لغات.",
      "Два раздела: страницы «вопрос — ответ» и последовательные главы уроков. Всё написано Nibras Code и доступно на 5 языках.",
    ),
  },
  html: {
    slug: "html-kurs",
    title: l5("HTML dərsləri: sıfırdan öyrən", "HTML lessons: learn from scratch", "HTML dersleri: sıfırdan öğren", "دروس HTML: تعلّم من الصفر", "Уроки HTML: учимся с нуля"),
    description: l5(
      "HTML-i addım-addım öyrən: Nibras Code-un yazdığı dərs fəsilləri və yeni başlayanların ən çox verdiyi suallara qısa cavablar.",
      "Learn HTML step by step: lesson chapters written by Nibras Code and short answers to the questions beginners ask most.",
      "HTML'yi adım adım öğren: Nibras Code'un yazdığı ders bölümleri ve yeni başlayanların en çok sorduğu sorulara kısa cevaplar.",
      "تعلّم HTML خطوة بخطوة: فصول دروس كتبها Nibras Code وإجابات قصيرة عن أكثر أسئلة المبتدئين.",
      "Изучайте HTML шаг за шагом: главы уроков, написанные Nibras Code, и короткие ответы на частые вопросы новичков.",
    ),
    keywords: l5("HTML dərsləri, HTML öyrən, HTML başlanğıc", "HTML lessons, learn HTML, HTML for beginners", "HTML dersleri, HTML öğren, HTML başlangıç", "دروس HTML, تعلم HTML, HTML للمبتدئين", "уроки HTML, учить HTML, HTML для начинающих"),
    intro: l5(
      "İki hissə var: sual-cavab səhifələri və ardıcıl dərs fəsilləri. Hamısı Nibras Code tərəfindən yazılıb və 5 dildə mövcuddur.",
      "There are two parts: question-and-answer pages and a sequence of lesson chapters. All of it is written by Nibras Code and available in 5 languages.",
      "İki bölüm var: soru-cevap sayfaları ve ardışık ders bölümleri. Hepsi Nibras Code tarafından yazıldı ve 5 dilde mevcut.",
      "هناك قسمان: صفحات أسئلة وأجوبة وفصول دروس متسلسلة. كتبها Nibras Code كلها وهي متاحة بخمس لغات.",
      "Два раздела: страницы «вопрос — ответ» и последовательные главы уроков. Всё написано Nibras Code и доступно на 5 языках.",
    ),
  },
  javascript: {
    slug: "javascript-kurs",
    title: l5("JavaScript dərsləri: sıfırdan öyrən", "JavaScript lessons: learn from scratch", "JavaScript dersleri: sıfırdan öğren", "دروس جافاسكريبت: تعلّم من الصفر", "Уроки JavaScript: учимся с нуля"),
    description: l5("JavaScript-ə console.log ilə başla, sonra if, for və funksiya yaz.", "Start JavaScript with console.log, then write if, for and a function.", "JavaScript'e console.log ile başla, sonra if, for ve fonksiyon yaz.", "ابدأ جافاسكريبت بـ console.log ثم اكتب if وfor ودالة.", "Начните JavaScript с console.log, затем напишите if, for и функцию."),
    keywords: l5("JavaScript dərsləri, console.log, JavaScript if for", "JavaScript lessons, console.log, JavaScript if for", "JavaScript dersleri, console.log, JavaScript if for", "دروس جافاسكريبت, console.log, if for", "уроки JavaScript, console.log, if for"),
    intro: l5("Qısa dərslər: ilk sətir, sonra şərt, dövr və funksiya. Hamısı Nibras Code tərəfindən yazılıb.", "Short lessons: the first line, then a condition, a loop and a function. Written by Nibras Code.", "Kısa dersler: ilk satır, sonra koşul, döngü ve fonksiyon. Nibras Code tarafından yazıldı.", "دروس قصيرة: السطر الأول ثم الشرط والحلقة والدالة. كتبها Nibras Code.", "Короткие уроки: первая строка, затем условие, цикл и функция. Написано Nibras Code."),
  },
  css: {
    slug: "css-kurs",
    title: l5("CSS dərsləri: rəng, qutu və hover", "CSS lessons: color, box and hover", "CSS dersleri: renk, kutu ve hover", "دروس CSS: اللون والصندوق وhover", "Уроки CSS: цвет, коробка и hover"),
    description: l5("CSS nədir, class və flex, sonra qutu (margin, padding) və hover.", "What CSS is, then the box (margin, padding) and hover.", "CSS nedir, class ve flex, sonra kutu (margin, padding) ve hover.", "ما هو CSS ثم الصندوق (margin وpadding) وhover.", "Что такое CSS, затем коробка (margin, padding) и hover."),
    keywords: l5("CSS nədir, CSS class, CSS flex, CSS margin, CSS hover", "what is CSS, CSS class, CSS flex, CSS margin, CSS hover", "CSS nedir, CSS class, CSS flex, CSS margin, CSS hover", "ما هو CSS, CSS class, CSS flex, CSS margin, CSS hover", "что такое CSS, CSS class, CSS flex, CSS margin, CSS hover"),
    intro: l5("Üç dərs: rəng və flex, qutu, hover. Nümunə kod səhifənin içindədir.", "Three lessons: color and flex, the box, and hover. The sample code is on the page.", "Üç ders: renk ve flex, kutu, hover. Örnek kod sayfanın içindedir.", "ثلاثة دروس: اللون وflex، الصندوق، وhover. الكود النموذجي في الصفحة.", "Три урока: цвет и flex, коробка и hover. Пример кода на странице."),
  },
  sql: {
    slug: "sql-kurs",
    title: l5("SQL dərsləri: oxu, sırala, say", "SQL lessons: read, sort, count", "SQL dersleri: oku, sırala, say", "دروس SQL: اقرأ ورتّب وعدّ", "Уроки SQL: читать, сортировать, считать"),
    description: l5("Cədvəldən oxu: SELECT və WHERE, sonra sıralama və sayma.", "Read a table: SELECT and WHERE, then sorting and counting.", "Tablodan oku: SELECT ve WHERE, sonra sıralama ve sayma.", "اقرأ من جدول: SELECT وWHERE ثم الترتيب والعد.", "Чтение таблицы: SELECT и WHERE, затем сортировка и подсчёт."),
    keywords: l5("SQL SELECT, SQL WHERE, SQL ORDER BY, SQL COUNT", "SQL SELECT, SQL WHERE, SQL ORDER BY, SQL COUNT", "SQL SELECT, SQL WHERE, SQL ORDER BY, SQL COUNT", "SQL SELECT, SQL WHERE, SQL ORDER BY, SQL COUNT", "SQL SELECT, SQL WHERE, SQL ORDER BY, SQL COUNT"),
    intro: l5("Üç dərs: cədvəldən sətir oxu, sırala və say.", "Three lessons: read rows, sort them and count them.", "Üç ders: tablodan satır oku, sırala ve say.", "ثلاثة دروس: اقرأ الصفوف ورتّبها وعدّها.", "Три урока: прочитать строки, отсортировать и посчитать."),
  },
};

function chap(
  kind: CourseKind,
  file: string,
  title: L5,
  description: L5,
  keywords: L5,
): CoursePage {
  return { slug: `${kind}-dars-${file}`, kind, source: "book", file, title, description, keywords };
}
function own(kind: CourseKind, file: string, title: L5, description: L5, keywords: L5): CoursePage {
  return { slug: `${kind}-sual-${file}`, kind, source: "own", file, title, description, keywords };
}

export const COURSE_PAGES: readonly CoursePage[] = [
  // ---- Python: original question-and-answer pages (5 languages)
  own("python", "baslangic",
    l5("Python-a necə başlamaq olar? Quraşdırma və ilk proqram", "How do I start with Python? Install and first program", "Python'a nasıl başlanır? Kurulum ve ilk program", "كيف أبدأ مع بايثون؟ التثبيت وأول برنامج", "Как начать с Python? Установка и первая программа"),
    l5("Python quraşdırılması, terminalda yoxlama və ilk print proqramı.", "Installing Python, checking it in the terminal and the first print program.", "Python kurulumu, terminalde kontrol ve ilk print programı.", "تثبيت بايثون والتحقق منه في الطرفية وأول برنامج print.", "Установка Python, проверка в терминале и первая программа с print."),
    l5("Python quraşdırma, ilk proqram, hello world", "install Python, first program, hello world", "Python kurulum, ilk program, hello world", "تثبيت بايثون, أول برنامج, hello world", "установка Python, первая программа, hello world")),
  own("python", "deyisen",
    l5("Python-da dəyişənlər və məlumat tipləri", "Variables and data types in Python", "Python'da değişkenler ve veri tipleri", "المتغيرات وأنواع البيانات في بايثون", "Переменные и типы данных в Python"),
    l5("Dəyişən nədir, int, str, list və dict nə üçündür.", "What a variable is, and what int, str, list and dict are for.", "Değişken nedir; int, str, list ve dict ne işe yarar.", "ما المتغير، وما فائدة int وstr وlist وdict.", "Что такое переменная и зачем нужны int, str, list и dict."),
    l5("Python dəyişən, tiplər, list, dict", "Python variable, types, list, dict", "Python değişken, tipler, list, dict", "متغير بايثون, أنواع البيانات, list, dict", "переменные Python, типы, list, dict")),
  own("python", "sert-dovr",
    l5("Python-da if, for və while: şərt və dövr", "if, for and while in Python: conditions and loops", "Python'da if, for ve while: koşul ve döngü", "if وfor وwhile في بايثون: الشروط والحلقات", "if, for и while в Python: условия и циклы"),
    l5("Şərtlə qərar vermək və təkrar iş üçün dövr.", "Making decisions with conditions and repeating work with loops.", "Koşulla karar vermek ve tekrar için döngü.", "اتخاذ القرار بالشروط وتكرار العمل بالحلقات.", "Принятие решений по условию и повтор действий циклами."),
    l5("Python if else, for dövrü, while", "Python if else, for loop, while", "Python if else, for döngüsü, while", "بايثون if else, حلقة for, while", "Python if else, цикл for, while")),
  own("python", "funksiya",
    l5("Python funksiyası: def, parametr və return", "Python functions: def, parameters and return", "Python fonksiyonu: def, parametre ve return", "دوال بايثون: def والمعاملات وreturn", "Функции Python: def, параметры и return"),
    l5("Funksiyanı necə yazmaq və çağırmaq olar.", "How to write and call a function.", "Fonksiyon nasıl yazılır ve çağrılır.", "كيف تكتب دالة وتستدعيها.", "Как написать и вызвать функцию."),
    l5("Python funksiya, def, return, parametr", "Python function, def, return, parameter", "Python fonksiyon, def, return, parametre", "دالة بايثون, def, return, معامل", "функция Python, def, return, параметр")),
  own("python", "xeta",
    l5("Python xətaları: IndentationError, NameError, TypeError nə deməkdir?", "Python errors: what IndentationError, NameError and TypeError mean", "Python hataları: IndentationError, NameError, TypeError ne demek?", "أخطاء بايثون: ماذا تعني IndentationError وNameError وTypeError", "Ошибки Python: что значат IndentationError, NameError и TypeError"),
    l5("Ən çox rast gəlinən xətaları oxumaq və düzəltmək.", "Reading and fixing the most common errors.", "En sık karşılaşılan hataları okumak ve düzeltmek.", "قراءة أكثر الأخطاء شيوعاً وإصلاحها.", "Как читать и исправлять самые частые ошибки."),
    l5("Python xəta, IndentationError, NameError, TypeError", "Python error, IndentationError, NameError, TypeError", "Python hata, IndentationError, NameError, TypeError", "خطأ بايثون, IndentationError, NameError, TypeError", "ошибка Python, IndentationError, NameError, TypeError")),
  own("python", "hardan",
    l5("Python-u hardan başlamaq? Nə qədər vaxt çəkir və JavaScript ilə fərqi", "Where to start with Python? How long it takes and Python vs JavaScript", "Python'a nereden başlanır? Ne kadar sürer ve JavaScript'ten farkı", "من أين أبدأ بايثون؟ كم يستغرق وما الفرق عن JavaScript", "С чего начать Python? Сколько времени нужно и чем он отличается от JavaScript"),
    l5("Yeni başlayanlar üçün plan, layihə fikirləri və dil seçimi.", "A plan for beginners, project ideas and choosing a language.", "Yeni başlayanlar için plan, proje fikirleri ve dil seçimi.", "خطة للمبتدئين وأفكار مشاريع واختيار اللغة.", "План для новичков, идеи проектов и выбор языка."),
    l5("Python öyrənmək, nə qədər çəkir, Python JavaScript", "learn Python, how long, Python vs JavaScript", "Python öğrenmek, ne kadar sürer, Python JavaScript", "تعلم بايثون, كم يستغرق, بايثون أم جافاسكريبت", "учить Python, сколько времени, Python или JavaScript")),
  // ---- Python: lesson chapters (original Nibras Code text)
  chap("python", "first-steps", l5("İlk addımlar: ilk Python proqramı", "First steps: your first Python program", "İlk adımlar: ilk Python programı", "الخطوات الأولى: أول برنامج بايثون", "Первые шаги: первая программа на Python"), l5("Hello World proqramını interpretatorda və faylda işlət.", "Run Hello World in the interpreter and from a file.", "Hello World programını yorumlayıcıda ve dosyadan çalıştır.", "شغّل Hello World في المفسّر ومن ملف.", "Запустите Hello World в интерпретаторе и из файла."), l5("Python ilk proqram, hello world", "Python first program, hello world", "Python ilk program, hello world", "بايثون أول برنامج, hello world", "Python первая программа, hello world")),
  chap("python", "basics", l5("Əsaslar: sabitlər, dəyişənlər, sətirlər", "Basics: literals, variables, strings", "Temeller: sabitler, değişkenler, dizeler", "الأساسيات: القيم الثابتة والمتغيرات والنصوص", "Основы: литералы, переменные, строки"), l5("Şərhlər, ədədlər, sətirlər, dəyişənlər və sətir quruluşu.", "Comments, numbers, strings, variables and program structure.", "Yorumlar, sayılar, dizeler, değişkenler ve program yapısı.", "التعليقات والأعداد والنصوص والمتغيرات وبنية البرنامج.", "Комментарии, числа, строки, переменные и структура программы."), l5("Python əsaslar, dəyişən, sətir", "Python basics, variable, string", "Python temeller, değişken, dize", "أساسيات بايثون, متغير, نص", "основы Python, переменная, строка")),
  chap("python", "operators", l5("Operatorlar və ifadələr", "Operators and expressions", "Operatörler ve ifadeler", "العوامل والتعابير", "Операторы и выражения"), l5("Riyazi, müqayisə və məntiqi operatorlar, üstünlük sırası.", "Arithmetic, comparison and logical operators, and precedence.", "Aritmetik, karşılaştırma ve mantıksal operatörler, öncelik sırası.", "العوامل الحسابية والمقارنة والمنطقية وأسبقيتها.", "Арифметические, сравнительные и логические операторы, приоритет."), l5("Python operatorlar, ifadələr", "Python operators, expressions", "Python operatörler, ifadeler", "عوامل بايثون, تعابير", "операторы Python, выражения")),
  chap("python", "control-flow", l5("İdarəetmə axını: if, while, for", "Control flow: if, while, for", "Kontrol akışı: if, while, for", "تدفّق التحكم: if وwhile وfor", "Управление потоком: if, while, for"), l5("Şərtlər və dövrlər, break və continue.", "Conditions and loops, break and continue.", "Koşullar ve döngüler, break ve continue.", "الشروط والحلقات وbreak وcontinue.", "Условия и циклы, break и continue."), l5("Python if while for, dövr", "Python if while for, loop", "Python if while for, döngü", "بايثون if while for, حلقة", "Python if while for, цикл")),
  chap("python", "functions", l5("Funksiyalar", "Functions", "Fonksiyonlar", "الدوال", "Функции"), l5("Funksiya təyini, parametrlər, lokal dəyişənlər, return və docstring.", "Defining functions, parameters, local variables, return and docstrings.", "Fonksiyon tanımı, parametreler, yerel değişkenler, return ve docstring.", "تعريف الدوال والمعاملات والمتغيرات المحلية وreturn وdocstring.", "Определение функций, параметры, локальные переменные, return и docstring."), l5("Python funksiyalar, parametr, return", "Python functions, parameters, return", "Python fonksiyonlar, parametre, return", "دوال بايثون, معاملات, return", "функции Python, параметры, return")),
  chap("python", "modules", l5("Modullar", "Modules", "Modüller", "الوحدات", "Модули"), l5("import, öz modulunu yazmaq, paketlər və pip.", "import, writing your own module, packages and pip.", "import, kendi modülünü yazmak, paketler ve pip.", "import وكتابة وحدتك والحزم وpip.", "import, собственный модуль, пакеты и pip."), l5("Python modul, import, paket", "Python module, import, package", "Python modül, import, paket", "وحدة بايثون, import, حزمة", "модуль Python, import, пакет")),
  chap("python", "data-structures", l5("Məlumat strukturları: list, tuple, dict, set", "Data structures: list, tuple, dict, set", "Veri yapıları: list, tuple, dict, set", "بنى البيانات: list وtuple وdict وset", "Структуры данных: list, tuple, dict, set"), l5("Siyahı, dəstə, lüğət və çoxluq, ardıcıllıqlar.", "Lists, tuples, dictionaries, sets and sequences.", "Liste, demet, sözlük, küme ve diziler.", "القوائم والصفوف والقواميس والمجموعات والمتتاليات.", "Списки, кортежи, словари, множества и последовательности."), l5("Python list tuple dict set", "Python list tuple dict set", "Python list tuple dict set", "بايثون list tuple dict set", "Python list tuple dict set")),
  chap("python", "problem-solving", l5("Məsələ həlli: söz sayğacı", "Problem solving: a word counter", "Problem çözme: kelime sayacı", "حل المسائل: عدّاد كلمات", "Решение задач: счётчик слов"), l5("Real məsələni mərhələlərlə proqrama çevir.", "Turn a real problem into a program, step by step.", "Gerçek bir problemi adım adım programa çevir.", "حوّل مشكلة حقيقية إلى برنامج خطوة بخطوة.", "Превратите реальную задачу в программу шаг за шагом."), l5("Python layihə, məsələ həlli, söz sayğacı", "Python project, problem solving, word counter", "Python proje, problem çözme, kelime sayacı", "مشروع بايثون, حل المسائل, عداد كلمات", "проект Python, решение задач, счётчик слов")),
  chap("python", "oop", l5("Obyekt yönümlü proqramlaşdırma", "Object-oriented programming", "Nesne yönelimli programlama", "البرمجة كائنية التوجّه", "Объектно-ориентированное программирование"), l5("Sinif, obyekt, metod, __init__ və varislik.", "Classes, objects, methods, __init__ and inheritance.", "Sınıf, nesne, metot, __init__ ve kalıtım.", "الأصناف والكائنات والدوال والبناء __init__ والوراثة.", "Классы, объекты, методы, __init__ и наследование."), l5("Python OOP, sinif, obyekt, varislik", "Python OOP, class, object, inheritance", "Python OOP, sınıf, nesne, kalıtım", "بايثون OOP, صنف, كائن, وراثة", "Python ООП, класс, объект, наследование")),
  chap("python", "input-output", l5("Giriş və çıxış: input, fayllar, JSON", "Input and output: input, files, JSON", "Girdi ve çıktı: input, dosyalar, JSON", "الإدخال والإخراج: input والملفات وJSON", "Ввод и вывод: input, файлы, JSON"), l5("İstifadəçidən məlumat al, fayla yaz və fayldan oxu.", "Read user input, write to a file and read from it.", "Kullanıcıdan veri al, dosyaya yaz ve dosyadan oku.", "اقرأ مدخلات المستخدم واكتب في ملف واقرأ منه.", "Читайте ввод пользователя, пишите в файл и читайте из него."), l5("Python input, fayl oxumaq yazmaq", "Python input, read write file", "Python input, dosya okuma yazma", "بايثون input, قراءة وكتابة ملف", "Python input, чтение и запись файла")),
  chap("python", "exceptions", l5("İstisnalar: try, except, finally", "Exceptions: try, except, finally", "Python istisnaları: try, except, finally", "الاستثناءات: try وexcept وfinally", "Исключения: try, except, finally"), l5("Xətanı tutmaq, raise və with ifadəsi.", "Catching errors, raise and the with statement.", "Hatayı yakalamak, raise ve with ifadesi.", "التقاط الأخطاء وraise وعبارة with.", "Перехват ошибок, raise и оператор with."), l5("Python try except, istisna", "Python try except, exception", "Python try except, istisna", "بايثون try except, استثناء", "Python try except, исключение")),
  chap("python", "stdlib", l5("Standart kitabxana", "The standard library", "Standart kütüphane", "المكتبة القياسية", "Стандартная библиотека"), l5("sys, os, pathlib, datetime, random və logging.", "sys, os, pathlib, datetime, random and logging.", "sys, os, pathlib, datetime, random ve logging.", "sys وos وpathlib وdatetime وrandom وlogging.", "sys, os, pathlib, datetime, random и logging."), l5("Python standart kitabxana, sys, logging", "Python standard library, sys, logging", "Python standart kütüphane, sys, logging", "المكتبة القياسية بايثون, sys, logging", "стандартная библиотека Python, sys, logging")),
  // ---- HTML: original question-and-answer pages (5 languages)
  own("html", "baslangic",
    l5("İlk HTML səhifəni necə yazmaq olar?", "How do I write my first HTML page?", "İlk HTML sayfası nasıl yazılır?", "كيف أكتب أول صفحة HTML؟", "Как написать первую HTML-страницу?"),
    l5("Səhifənin skeleti, faylı saxlamaq və brauzerdə açmaq.", "The page skeleton, saving the file and opening it in a browser.", "Sayfa iskeleti, dosyayı kaydetmek ve tarayıcıda açmak.", "هيكل الصفحة وحفظ الملف وفتحه في المتصفح.", "Каркас страницы, сохранение файла и открытие в браузере."),
    l5("HTML ilk səhifə, index.html, HTML skelet", "HTML first page, index.html, HTML skeleton", "HTML ilk sayfa, index.html, HTML iskelet", "أول صفحة HTML, index.html, هيكل HTML", "первая страница HTML, index.html, каркас HTML")),
  own("html", "teqler",
    l5("Ən çox işlənən HTML teqləri: qısa siyahı", "The most used HTML tags: a short list", "En çok kullanılan HTML etiketleri: kısa liste", "أكثر وسوم HTML استخداماً: قائمة مختصرة", "Самые используемые теги HTML: короткий список"),
    l5("Başlıq, abzas, siyahı, link, şəkil və div/span.", "Headings, paragraphs, lists, links, images and div/span.", "Başlık, paragraf, liste, bağlantı, görsel ve div/span.", "العناوين والفقرات والقوائم والروابط والصور وdiv/span.", "Заголовки, абзацы, списки, ссылки, картинки и div/span."),
    l5("HTML teqlər, h1, p, a, img, ul", "HTML tags, h1, p, a, img, ul", "HTML etiketleri, h1, p, a, img, ul", "وسوم HTML, h1, p, a, img, ul", "теги HTML, h1, p, a, img, ul")),
  own("html", "link-sekil",
    l5("HTML-də link və şəkil: href, src və alt", "Links and images in HTML: href, src and alt", "HTML'de bağlantı ve görsel: href, src ve alt", "الروابط والصور في HTML: href وsrc وalt", "Ссылки и изображения в HTML: href, src и alt"),
    l5("Link və şəkil niyə işləmir və alt mətni niyə vacibdir.", "Why a link or image does not work, and why alt text matters.", "Bağlantı veya görsel neden çalışmaz, alt metni neden önemli.", "لماذا لا يعمل الرابط أو الصورة ولماذا يهم النص البديل.", "Почему не работает ссылка или картинка и зачем нужен alt."),
    l5("HTML link, şəkil, alt, href, src", "HTML link, image, alt, href, src", "HTML bağlantı, görsel, alt, href, src", "رابط HTML, صورة, alt, href, src", "HTML ссылка, изображение, alt, href, src")),
  own("html", "form",
    l5("HTML formu: input, label və button", "HTML forms: input, label and button", "HTML formu: input, label ve button", "نماذج HTML: input وlabel وbutton", "HTML-формы: input, label и button"),
    l5("Sadə giriş formu qurmaq və sahə tipləri.", "Building a simple form and choosing field types.", "Basit bir form kurmak ve alan tipleri.", "بناء نموذج بسيط واختيار أنواع الحقول.", "Простая форма и типы полей."),
    l5("HTML form, input tipləri, label, button", "HTML form, input types, label, button", "HTML form, input tipleri, label, button", "نموذج HTML, أنواع input, label, button", "HTML форма, типы input, label, button")),
  own("html", "semantik",
    l5("Semantik HTML: header, nav, main, footer nə üçündür?", "Semantic HTML: what header, nav, main and footer are for", "Anlamsal HTML: header, nav, main, footer ne işe yarar?", "HTML الدلالي: فائدة header وnav وmain وfooter", "Семантический HTML: зачем header, nav, main и footer"),
    l5("Səhifəni mənalı hissələrə bölmək, əlçatanlıq və SEO.", "Dividing a page into meaningful parts, accessibility and SEO.", "Sayfayı anlamlı bölümlere ayırmak, erişilebilirlik ve SEO.", "تقسيم الصفحة إلى أجزاء ذات معنى وإمكانية الوصول وSEO.", "Деление страницы на смысловые части, доступность и SEO."),
    l5("semantik HTML, header, nav, main, footer", "semantic HTML, header, nav, main, footer", "anlamsal HTML, header, nav, main, footer", "HTML الدلالي, header, nav, main, footer", "семантический HTML, header, nav, main, footer")),
  own("html", "xeta",
    l5("HTML işləmir: ən çox edilən 8 səhv", "My HTML does not work: the 8 most common mistakes", "HTML çalışmıyor: en sık yapılan 8 hata", "HTML لا يعمل: أكثر 8 أخطاء شيوعاً", "HTML не работает: 8 самых частых ошибок"),
    l5("Bağlanmayan teq, yanlış fayl adı, kodlaşdırma və s.", "Unclosed tags, wrong file names, encoding and more.", "Kapanmayan etiket, yanlış dosya adı, karakter kodlaması ve fazlası.", "وسوم غير مغلقة وأسماء ملفات خاطئة والترميز وغيرها.", "Незакрытые теги, неверные имена файлов, кодировка и другое."),
    l5("HTML işləmir, HTML səhv, teq bağlanmır", "HTML not working, HTML mistakes, unclosed tag", "HTML çalışmıyor, HTML hata, etiket kapanmıyor", "HTML لا يعمل, أخطاء HTML, وسم غير مغلق", "HTML не работает, ошибки HTML, незакрытый тег")),
  // ---- HTML: lesson chapters (original Nibras Code text)
  chap("html", "basic-syntax", l5("HTML sintaksisinin əsasları", "Basic HTML syntax", "Temel HTML sözdizimi", "أساسيات صياغة HTML", "Основы синтаксиса HTML"), l5("Element, teq, atribut, boş elementlər, doctype və düzgün yerləşdirmə.", "Elements, tags, attributes, void elements, doctype and correct nesting.", "Öğe, etiket, nitelik, boş öğeler, doctype ve doğru iç içe yerleştirme.", "العناصر والوسوم والسمات والعناصر الفارغة وdoctype والتداخل الصحيح.", "Элементы, теги, атрибуты, пустые элементы, doctype и правильная вложенность."), l5("HTML sintaksis, element, teq, atribut", "HTML syntax, element, tag, attribute", "HTML sözdizimi, öğe, etiket, nitelik", "صياغة HTML, عنصر, وسم, سمة", "синтаксис HTML, элемент, тег, атрибут")),
  chap("html", "headings-paragraphs", l5("Başlıqlar və abzaslar", "Headings and paragraphs", "Başlıklar ve paragraflar", "العناوين والفقرات", "Заголовки и абзацы"), l5("h1–h6 iyerarxiyası və p elementi.", "The h1–h6 hierarchy and the p element.", "h1–h6 hiyerarşisi ve p öğesi.", "تسلسل h1–h6 وعنصر p.", "Иерархия h1–h6 и элемент p."), l5("HTML başlıq, h1, abzas, p", "HTML heading, h1, paragraph, p", "HTML başlık, h1, paragraf, p", "عناوين HTML, h1, فقرة, p", "HTML заголовок, h1, абзац, p")),
  chap("html", "lists", l5("Siyahılar", "Lists", "Listeler", "القوائم", "Списки"), l5("Nömrəsiz, nömrəli və təsvir siyahıları.", "Unordered, ordered and description lists.", "Sırasız, sıralı ve açıklama listeleri.", "القوائم غير المرتبة والمرتبة والوصفية.", "Маркированные, нумерованные списки и списки описаний."), l5("HTML siyahı, ul, ol, li", "HTML list, ul, ol, li", "HTML liste, ul, ol, li", "قائمة HTML, ul, ol, li", "HTML список, ul, ol, li")),
  chap("html", "emphasis", l5("Vurğu və əhəmiyyət", "Emphasis and importance", "Vurgu ve önem", "التوكيد والأهمية", "Выделение и важность"), l5("em, strong, i, b arasındakı fərq.", "The difference between em, strong, i and b.", "em, strong, i ve b arasındaki fark.", "الفرق بين em وstrong وi وb.", "Разница между em, strong, i и b."), l5("HTML em strong, qalın, maili", "HTML em strong, bold, italic", "HTML em strong, kalın, italik", "HTML em strong, عريض, مائل", "HTML em strong, жирный, курсив")),
  chap("html", "links", l5("Linklər yaratmaq", "Creating hyperlinks", "Bağlantılar oluşturmak", "إنشاء الروابط", "Создание гиперссылок"), l5("a elementi, nisbi və mütləq ünvan, e-poçt linki.", "The a element, relative and absolute URLs, email links.", "a öğesi, göreli ve mutlak adresler, e-posta bağlantısı.", "عنصر a والعناوين النسبية والمطلقة وروابط البريد.", "Элемент a, относительные и абсолютные адреса, ссылки на e-mail."), l5("HTML link, a href, bağlantı", "HTML link, a href, hyperlink", "HTML bağlantı, a href", "رابط HTML, a href", "HTML ссылка, a href")),
  chap("html", "images", l5("Şəkillər", "Images in HTML", "HTML'de görseller", "الصور في HTML", "Изображения в HTML"), l5("img, alt mətni, ölçü, figure və figcaption.", "img, alt text, sizing, figure and figcaption.", "img, alt metni, boyut, figure ve figcaption.", "img والنص البديل والأبعاد وfigure وfigcaption.", "img, alt-текст, размеры, figure и figcaption."), l5("HTML şəkil, img, alt", "HTML image, img, alt", "HTML görsel, img, alt", "صورة HTML, img, alt", "HTML изображение, img, alt")),
  chap("html", "tables", l5("Cədvəllərin əsasları", "HTML table basics", "HTML tablo temelleri", "أساسيات جداول HTML", "Основы таблиц HTML"), l5("table, tr, td, th, colspan və rowspan.", "table, tr, td, th, colspan and rowspan.", "table, tr, td, th, colspan ve rowspan.", "table وtr وtd وth وcolspan وrowspan.", "table, tr, td, th, colspan и rowspan."), l5("HTML cədvəl, table, tr, td", "HTML table, tr, td, th", "HTML tablo, table, tr, td", "جدول HTML, table, tr, td", "HTML таблица, table, tr, td")),
  chap("html", "forms", l5("HTML formları", "HTML forms", "HTML formları dersi", "نماذج HTML", "HTML-формы"), l5("form, input, label, button və sahə növləri.", "form, input, label, button and field types.", "form, input, label, button ve alan türleri.", "form وinput وlabel وbutton وأنواع الحقول.", "form, input, label, button и типы полей."), l5("HTML form, input, label", "HTML form, input, label", "HTML form, input, label", "نموذج HTML, input, label", "HTML форма, input, label")),
  chap("html", "document-structure", l5("Sənədin quruluşu", "Document and website structure", "Belge ve site yapısı", "بنية المستند والموقع", "Структура документа и сайта"), l5("header, nav, main, article, section, aside, footer.", "header, nav, main, article, section, aside, footer.", "header, nav, main, article, section, aside, footer.", "header وnav وmain وarticle وsection وaside وfooter.", "header, nav, main, article, section, aside, footer."), l5("HTML sənəd quruluşu, semantik", "HTML document structure, semantic", "HTML belge yapısı, anlamsal", "بنية مستند HTML, دلالي", "структура HTML, семантика")),
  chap("html", "metadata", l5("Səhifə metaməlumatı: head və meta", "Webpage metadata: head and meta", "Sayfa üstverisi: head ve meta", "بيانات الصفحة الوصفية: head وmeta", "Метаданные страницы: head и meta"), l5("title, meta charset, viewport, description, favicon.", "title, meta charset, viewport, description, favicon.", "title, meta charset, viewport, description, favicon.", "title وmeta charset وviewport وdescription وfavicon.", "title, meta charset, viewport, description, favicon."), l5("HTML meta, head, viewport, title", "HTML meta, head, viewport, title", "HTML meta, head, viewport, title", "HTML meta, head, viewport, title", "HTML meta, head, viewport, title")),
  chap("html", "debugging", l5("HTML xətalarını tapmaq", "Debugging HTML", "HTML hata ayıklama", "تصحيح أخطاء HTML", "Отладка HTML"), l5("Validator, açılmayan teqlər və yanlış yerləşdirmə.", "The validator, unclosed tags and wrong nesting.", "Doğrulayıcı, kapanmayan etiketler ve yanlış iç içe yerleştirme.", "المدقّق والوسوم غير المغلقة والتداخل الخاطئ.", "Валидатор, незакрытые теги и неверная вложенность."), l5("HTML xəta, validator, debug", "HTML errors, validator, debug", "HTML hata, doğrulayıcı, debug", "أخطاء HTML, مدقق, تصحيح", "ошибки HTML, валидатор, отладка")),
  own("javascript", "baslangic",
    l5("JavaScript-ə necə başlamaq olar? console.log", "How do I start JavaScript? console.log", "JavaScript'e nasıl başlanır? console.log", "كيف أبدأ جافاسكريبت؟ console.log", "Как начать JavaScript? console.log"),
    l5("İlk HTML səhifədə console.log ilə bir cümlə yaz.", "Write one sentence with console.log on your first HTML page.", "İlk HTML sayfada console.log ile bir cümle yaz.", "اكتب جملة بـ console.log في أول صفحة HTML.", "Напишите одну фразу через console.log на первой HTML-странице."),
    l5("JavaScript başlanğıc, console.log, ilk proqram", "JavaScript start, console.log, first program", "JavaScript başlangıç, console.log, ilk program", "بداية جافاسكريبت, console.log, أول برنامج", "начало JavaScript, console.log, первая программа")),
  own("javascript", "idare",
    l5("JavaScript if, for və funksiya", "JavaScript if, for and functions", "JavaScript if, for ve fonksiyon", "جافاسكريبت if وfor والدالة", "JavaScript if, for и функция"),
    l5("Şərt, dövr və öz funksiyanı yaz.", "Write a condition, a loop and your own function.", "Koşul, döngü ve kendi fonksiyonunu yaz.", "اكتب شرطاً وحلقة ودالتك.", "Напишите условие, цикл и свою функцию."),
    l5("JavaScript if else, for dövrü, function return", "JavaScript if else, for loop, function return", "JavaScript if else, for döngüsü, function return", "جافاسكريبت if else, حلقة for, function return", "JavaScript if else, цикл for, function return")),
  own("javascript", "massiv",
    l5("JavaScript massivi: push və length", "JavaScript arrays: push and length", "JavaScript dizisi: push ve length", "مصفوفات جافاسكريبت: push وlength", "Массивы JavaScript: push и length"),
    l5("Bir siyahıda bir neçə dəyər saxla, sona element əlavə et və sayını oxu.", "Keep several values in one list, add an item at the end and read the count.", "Bir listede birkaç değer tut, sona öğe ekle ve sayıyı oku.", "احفظ عدة قيم في قائمة واحدة وأضف عنصراً في النهاية واقرأ العدد.", "Храните несколько значений в одном списке, добавьте элемент в конец и прочитайте число."),
    l5("JavaScript massiv, push, length, indeks", "JavaScript array, push, length, index", "JavaScript dizi, push, length, indeks", "مصفوفة جافاسكريبت, push, length, فهرس", "массив JavaScript, push, length, индекс")),
  own("javascript", "for-massiv",
    l5("JavaScript: for dövrü ilə massivi gəzmək", "JavaScript: walk an array with a for loop", "JavaScript: for döngüsü ile diziyi gezmek", "جافاسكريبت: المرور على المصفوفة بحلقة for", "JavaScript: обойти массив циклом for"),
    l5("Elementləri oxu, cəmi və ən böyüyünü tap, cütləri seç və massivi tərsinə gəz.", "Read the items, find the sum and the largest, pick the evens and walk the array backwards.", "Öğeleri oku, toplamı ve en büyüğü bul, çiftleri seç ve diziyi tersten gez.", "اقرأ العناصر وجد المجموع والأكبر واختر الأزواج وامشِ المصفوفة عكساً.", "Прочитайте элементы, найдите сумму и максимум, выберите чётные и пройдите массив назад."),
    l5("JavaScript for dövrü, massiv gəzmək, for of", "JavaScript for loop, walk an array, for of", "JavaScript for döngüsü, dizi gezmek, for of", "حلقة for جافاسكريبت, المرور على مصفوفة, for of", "цикл for JavaScript, обход массива, for of")),
  own("javascript", "funksiya",
    l5("JavaScript funksiyası: parametr və return", "JavaScript functions: parameters and return", "JavaScript fonksiyonu: parametre ve return", "دالة جافاسكريبت: المعامل وreturn", "Функция JavaScript: параметр и return"),
    l5("Funksiyanı yaz, çağır, parametr ver və return ilə nəticəni geri al.", "Write a function, call it, pass a parameter and get the result back with return.", "Fonksiyonu yaz, çağır, parametre ver ve return ile sonucu geri al.", "اكتب دالة واستدعها ومرّر معاملاً واسترجع النتيجة بـ return.", "Напишите функцию, вызовите её, передайте параметр и верните результат через return."),
    l5("JavaScript funksiya, function, return, parametr", "JavaScript function, return, parameter", "JavaScript fonksiyon, function, return, parametre", "دالة جافاسكريبت, function, return, معامل", "функция JavaScript, function, return, параметр")),
  own("javascript", "obyekt",
    l5("JavaScript obyekti: açar və dəyər", "JavaScript objects: key and value", "JavaScript nesnesi: anahtar ve değer", "كائن جافاسكريبت: مفتاح وقيمة", "Объект JavaScript: ключ и значение"),
    l5("Obyekt yaz, nöqtə və mötərizə ilə oxu, xüsusiyyət əlavə et və sil.", "Write an object, read it with a dot and brackets, add a property and delete one.", "Nesne yaz, nokta ve parantezle oku, özellik ekle ve sil.", "اكتب كائناً واقرأه بنقطة وأقواس وأضف خاصية واحذفها.", "Напишите объект, прочитайте его точкой и скобками, добавьте свойство и удалите его."),
    l5("JavaScript obyekt, açar dəyər, delete, undefined", "JavaScript object, key value, delete, undefined", "JavaScript nesne, anahtar değer, delete, undefined", "كائن جافاسكريبت, مفتاح قيمة, delete, undefined", "объект JavaScript, ключ значение, delete, undefined")),
  own("javascript", "api",
    l5("JavaScript: süni intellekt API-si", "JavaScript: an AI API", "JavaScript: yapay zeka API'si", "جافاسكريبت: واجهة ذكاء اصطناعي", "JavaScript: API искусственного интеллекта"),
    l5("Gemini-yə fetch ilə sual göndər və cavabı obyektdən oxu. Açar gizli qalır.", "Send a question to Gemini with fetch and read the answer from the object. The key stays secret.", "Gemini'ye fetch ile soru gönder ve cevabı nesneden oku. Anahtar gizli kalır.", "أرسل سؤالاً إلى Gemini بـ fetch واقرأ الجواب من الكائن. المفتاح يبقى سراً.", "Отправьте вопрос в Gemini через fetch и прочитайте ответ из объекта. Ключ остаётся секретом."),
    l5("JavaScript API, Gemini API, fetch JSON", "JavaScript API, Gemini API, fetch JSON", "JavaScript API, Gemini API, fetch JSON", "جافاسكريبت API, Gemini API, fetch JSON", "JavaScript API, Gemini API, fetch JSON")),
  own("javascript", "async",
    l5("JavaScript async və await: cavabı gözləmək", "JavaScript async and await: wait for the answer", "JavaScript async ve await: cevabı beklemek", "جافاسكريبت async وawait: انتظار الجواب", "JavaScript async и await: дождаться ответа"),
    l5("fetch və json qarşısına await yaz. Xətanı try və catch tutur.", "Write await in front of fetch and json. try and catch hold the error.", "fetch ve json önüne await yaz. Hatayı try ve catch tutar.", "اكتب await أمام fetch وjson. try وcatch يمسكان الخطأ.", "Напиши await перед fetch и json. Ошибку ловят try и catch."),
    l5("JavaScript async await, try catch, fetch", "JavaScript async await, try catch, fetch", "JavaScript async await, try catch, fetch", "جافاسكريبت async await, try catch, fetch", "JavaScript async await, try catch, fetch")),
  own("javascript", "env",
    l5("JavaScript: API açarını .env faylında saxla", "JavaScript: keep the API key in a .env file", "JavaScript: API anahtarını .env dosyasında tut", "جافاسكريبت: احفظ مفتاح API في ملف .env", "JavaScript: храни ключ API в файле .env"),
    l5("Açarı kodun içinə yazma. .env, .gitignore və Vercel dəyişəni.", "Do not write the key in the code. .env, .gitignore and a Vercel variable.", "Anahtarı kodun içine yazma. .env, .gitignore ve Vercel değişkeni.", "لا تكتب المفتاح داخل الكود. .env و.gitignore ومتغير Vercel.", "Не пиши ключ в код. .env, .gitignore и переменная Vercel."),
    l5("API açarı, .env, process.env, gitignore", "API key, .env, process.env, gitignore", "API anahtarı, .env, process.env, gitignore", "مفتاح API, .env, process.env, gitignore", "ключ API, .env, process.env, gitignore")),
  own("javascript", "system",
    l5("JavaScript: systemInstruction, gizli qayda", "JavaScript: systemInstruction, a hidden rule", "JavaScript: systemInstruction, gizli kural", "جافاسكريبت: systemInstruction، قاعدة مخفية", "JavaScript: systemInstruction, скрытое правило"),
    l5("AI-ya kim olduğunu və nədən imtina edəcəyini systemInstruction ilə de.", "Tell the AI who it is and what it must refuse, with systemInstruction.", "AI'ya kim olduğunu ve neden geri çevireceğini systemInstruction ile söyle.", "قل للذكاء من هو وماذا يرفض عبر systemInstruction.", "Скажи ИИ, кто он и от чего отказывается, через systemInstruction."),
    l5("systemInstruction, sistem təlimatı, Gemini", "systemInstruction, system prompt, Gemini", "systemInstruction, sistem talimatı, Gemini", "systemInstruction, تعليمة النظام, Gemini", "systemInstruction, системная инструкция, Gemini")),
  own("javascript", "yaddas",
    l5("JavaScript: AI söhbətinin yaddaşı", "JavaScript: memory for an AI chat", "JavaScript: AI sohbetinin hafızası", "جافاسكريبت: ذاكرة محادثة الذكاء", "JavaScript: память чата с ИИ"),
    l5("Hər mesajı massivdə saxla və contents kimi yenidən göndər. Rollar user və model-dir.", "Keep every message in an array and send it again as contents. The roles are user and model.", "Her mesajı dizide tut ve contents olarak yeniden gönder. Roller user ve model'dir.", "احفظ كل رسالة في مصفوفة وأعد إرسالها كـ contents. الدوران هما user وmodel.", "Храни каждое сообщение в массиве и отправляй его снова как contents. Роли — user и model."),
    l5("AI yaddaş, role user model, push, slice", "AI memory, role user model, push, slice", "AI hafıza, role user model, push, slice", "ذاكرة الذكاء, role user model, push, slice", "память ИИ, role user model, push, slice")),
  own("javascript", "json",
    l5("JavaScript: AI-dan JSON cavab almaq", "JavaScript: get a JSON answer from AI", "JavaScript: AI'dan JSON cevap almak", "جافاسكريبت: احصل على جواب JSON من الذكاء", "JavaScript: получить от ИИ ответ JSON"),
    l5("responseMimeType ilə təmiz JSON istə və JSON.parse ilə obyektə çevir.", "Ask for clean JSON with responseMimeType and turn it into an object with JSON.parse.", "responseMimeType ile temiz JSON iste ve JSON.parse ile nesneye çevir.", "اطلب JSON نظيفاً بـ responseMimeType وحوّله إلى كائن بـ JSON.parse.", "Попроси чистый JSON через responseMimeType и преврати его в объект через JSON.parse."),
    l5("JSON.parse, responseMimeType, generationConfig, Gemini", "JSON.parse, responseMimeType, generationConfig, Gemini", "JSON.parse, responseMimeType, generationConfig, Gemini", "JSON.parse, responseMimeType, generationConfig, Gemini", "JSON.parse, responseMimeType, generationConfig, Gemini")),
  own("javascript", "rag",
    l5("JavaScript: RAG, sənəddən cavab almaq", "JavaScript: RAG, answer from a document", "JavaScript: RAG, belgeden cevap almak", "جافاسكريبت: RAG، جواب من مستند", "JavaScript: RAG, ответ из документа"),
    l5("Suala uyğun paraqrafı tap və AI-ya yalnız ondan cavab verdir.", "Find the paragraph that matches the question and make the AI answer only from it.", "Soruya uyan paragrafı bul ve AI'ya yalnız ondan cevap verdir.", "جد الفقرة المناسبة للسؤال واجعل الذكاء يجيب منها فقط.", "Найди абзац под вопрос и заставь ИИ отвечать только из него."),
    l5("RAG, sənəd, systemInstruction, Supabase", "RAG, document, systemInstruction, Supabase", "RAG, belge, systemInstruction, Supabase", "RAG, مستند, systemInstruction, Supabase", "RAG, документ, systemInstruction, Supabase")),
  own("javascript", "agent",
    l5("JavaScript: AI agent və function calling", "JavaScript: an AI agent and function calling", "JavaScript: AI agent ve function calling", "جافاسكريبت: وكيل ذكاء وfunction calling", "JavaScript: агент ИИ и function calling"),
    l5("AI funksiyanı özü işlətmir. functionCall deyir, sən işlədib functionResponse qaytarırsan.", "The AI does not run the function itself. It says functionCall, you run it and return functionResponse.", "AI fonksiyonu kendisi çalıştırmaz. functionCall der, sen çalıştırıp functionResponse döndürürsün.", "الذكاء لا يشغّل الدالة بنفسه. يقول functionCall، أنت تشغّلها وتُرجع functionResponse.", "ИИ сам функцию не запускает. Он говорит functionCall, ты запускаешь и возвращаешь functionResponse."),
    l5("AI agent, functionCall, tools, functionResponse", "AI agent, functionCall, tools, functionResponse", "AI agent, functionCall, tools, functionResponse", "وكيل ذكاء, functionCall, tools, functionResponse", "агент ИИ, functionCall, tools, functionResponse")),
  own("javascript", "xulase",
    l5("JavaScript: 8 AI dərsinin xülasəsi", "JavaScript: summary of the 8 AI lessons", "JavaScript: 8 AI dersinin özeti", "جافاسكريبت: خلاصة دروس الذكاء الثمانية", "JavaScript: итог 8 уроков об ИИ"),
    l5("API-dən agentə qədər nə öyrənildi və bundan sonra nə qurmaq olar.", "What was learned from the API to the agent, and what you can build next.", "API'den agenta kadar ne öğrenildi ve bundan sonra ne kurulabilir.", "ماذا تُعلّم من الواجهة إلى الوكيل، وما الذي يمكن بناؤه بعد ذلك.", "Что пройдено от API до агента и что можно собрать дальше."),
    l5("AI dərsləri xülasə, RAG, function calling", "AI lessons summary, RAG, function calling", "AI dersleri özet, RAG, function calling", "خلاصة دروس الذكاء, RAG, function calling", "итог уроков ИИ, RAG, function calling")),
  own("javascript", "capacitor",
    l5("Veb saytı Android tətbiqinə çevirmək: Capacitor", "Turn a website into an Android app: Capacitor", "Web sitesini Android uygulamasına çevirmek: Capacitor", "حوّل الموقع إلى تطبيق أندرويد: Capacitor", "Превратить сайт в приложение Android: Capacitor"),
    l5("Capacitor saytı WebView-də açır. Play üçün AAB və yeni hesabda qapalı test lazımdır.", "Capacitor opens the site in a WebView. Play wants an AAB, and a new account needs closed testing.", "Capacitor siteyi WebView'de açar. Play için AAB ve yeni hesapta kapalı test gerekir.", "Capacitor يفتح الموقع في WebView. Play يريد AAB، والحساب الجديد يحتاج اختباراً مغلقاً.", "Capacitor открывает сайт в WebView. Play хочет AAB, а новому аккаунту нужен закрытый тест."),
    l5("Capacitor, Android AAB, Play Console, qapalı test", "Capacitor, Android AAB, Play Console, closed testing", "Capacitor, Android AAB, Play Console, kapalı test", "Capacitor, Android AAB, Play Console, اختبار مغلق", "Capacitor, Android AAB, Play Console, закрытый тест")),
  own("javascript", "revenuecat",
    l5("Tətbiqdə abunə: RevenueCat", "In-app subscription: RevenueCat", "Uygulamada abonelik: RevenueCat", "اشتراك داخل التطبيق: RevenueCat", "Подписка в приложении: RevenueCat"),
    l5("Play məhsulunu entitlement ilə yoxla. Android açarı goog_ ilə başlayır.", "Check the Play product through an entitlement. The Android key starts with goog_.", "Play ürününü entitlement ile kontrol et. Android anahtarı goog_ ile başlar.", "افحص منتج Play عبر entitlement. مفتاح أندرويد يبدأ بـ goog_.", "Проверяй продукт Play через entitlement. Ключ Android начинается с goog_."),
    l5("RevenueCat, abunə, entitlement, purchases-capacitor", "RevenueCat, subscription, entitlement, purchases-capacitor", "RevenueCat, abonelik, entitlement, purchases-capacitor", "RevenueCat, اشتراك, entitlement, purchases-capacitor", "RevenueCat, подписка, entitlement, purchases-capacitor")),
  own("javascript", "termux",
    l5("Telefonda APK yığmaq: Termux və Gradle", "Build an APK on a phone: Termux and Gradle", "Telefonda APK derlemek: Termux ve Gradle", "ابنِ APK على الهاتف: Termux وGradle", "Собрать APK на телефоне: Termux и Gradle"),
    l5("Kompütersiz debug APK. Bu fayl Play-ə getmir, telefonda yoxlamaq üçündür.", "A debug APK without a computer. This file does not go to Play. It is for testing on the phone.", "Bilgisayarsız debug APK. Bu dosya Play'e gitmez, telefonda denemek içindir.", "APK تجريبي بلا حاسوب. هذا الملف لا يذهب إلى Play، هو للتجربة على الهاتف.", "Отладочный APK без компьютера. Этот файл не идёт в Play, он для проверки на телефоне."),
    l5("Termux, Gradle, assembleDebug, debug APK", "Termux, Gradle, assembleDebug, debug APK", "Termux, Gradle, assembleDebug, debug APK", "Termux, Gradle, assembleDebug, debug APK", "Termux, Gradle, assembleDebug, debug APK")),
  own("javascript", "duyme",
    l5("JavaScript-də düyməyə basanda nə olsun?", "What happens when a button is clicked in JavaScript?", "JavaScript'te düğmeye basınca ne olsun?", "ماذا يحدث عند الضغط على زر في جافاسكريبت؟", "Что происходит при нажатии кнопки в JavaScript?"),
    l5("Klik hadisəsi, yazını dəyişmək və sayğac.", "A click event, changing text and a counter.", "Tıklama olayı, yazıyı değiştirmek ve sayaç.", "حدث النقر وتغيير النص والعدّاد.", "Событие клика, смена текста и счётчик."),
    l5("JavaScript düymə, onclick, addEventListener, textContent", "JavaScript button, onclick, addEventListener, textContent", "JavaScript düğme, onclick, addEventListener, textContent", "زر جافاسكريبت, onclick, addEventListener, textContent", "кнопка JavaScript, onclick, addEventListener, textContent")),
  own("javascript", "input",
    l5("JavaScript: input-dan yazını oxumaq", "JavaScript: read text from an input", "JavaScript: input'tan yazıyı okumak", "جافاسكريبت: قراءة النص من input", "JavaScript: прочитать текст из input"),
    l5("prompt, HTML input.value və ədədə çevirmə. Cancel null qaytarır.", "prompt, HTML input.value and turning text into a number. Cancel returns null.", "prompt, HTML input.value ve sayıya çevirme. Cancel null döndürür.", "prompt وinput.value في HTML والتحويل إلى رقم. الإلغاء يُرجع null.", "prompt, HTML input.value и перевод в число. Cancel возвращает null."),
    l5("JavaScript prompt, input value, Number, readline", "JavaScript prompt, input value, Number, readline", "JavaScript prompt, input value, Number, readline", "جافاسكريبت prompt, input value, Number, readline", "JavaScript prompt, input value, Number, readline")),
  own("javascript", "undefined",
    l5("JavaScript xətası: undefined nə deməkdir?", "A JavaScript error: what does undefined mean?", "JavaScript hatası: undefined ne demek?", "خطأ جافاسكريبت: ماذا يعني undefined؟", "Ошибка JavaScript: что значит undefined?"),
    l5("Dəyər verilməyən dəyişən, olmayan indeks və null fərqi.", "A variable with no value, a missing index and the difference from null.", "Değeri olmayan değişken, olmayan indeks ve null farkı.", "متغير بلا قيمة وفهرس غير موجود والفرق عن null.", "Переменная без значения, несуществующий индекс и отличие от null."),
    l5("JavaScript undefined, null, TypeError", "JavaScript undefined, null, TypeError", "JavaScript undefined, null, TypeError", "جافاسكريبت undefined, null, TypeError", "JavaScript undefined, null, TypeError")),
  own("css", "nedir",
    l5("CSS nədir? class, rəng və flex", "What is CSS? class, color and flex", "CSS nedir? class, renk ve flex", "ما هو CSS؟ class واللون وflex", "Что такое CSS? class, цвет и flex"),
    l5("Səhifəyə rəng ver, class yaz və elementləri yan-yana düz.", "Give a page color, write a class and place elements side by side.", "Sayfaya renk ver, class yaz ve öğeleri yan yana diz.", "أعطِ الصفحة لوناً واكتب class وضع العناصر جنباً إلى جنب.", "Задайте странице цвет, напишите class и поставьте элементы рядом."),
    l5("CSS nədir, CSS class, display flex", "what is CSS, CSS class, display flex", "CSS nedir, CSS class, display flex", "ما هو CSS, CSS class, display flex", "что такое CSS, CSS class, display flex")),
  own("css", "qutu",
    l5("CSS qutusu: margin, padding və border", "The CSS box: margin, padding and border", "CSS kutusu: margin, padding ve border", "صندوق CSS: margin وpadding وborder", "Коробка CSS: margin, padding и border"),
    l5("Çöldəki boşluq margin, içdəki boşluq padding, xətt isə border-dir.", "The outer space is margin, the inner space is padding, and the line is border.", "Dış boşluk margin, iç boşluk padding, çizgi ise border'dır.", "الفراغ الخارجي margin والفراغ الداخلي padding والخط هو border.", "Внешний зазор — margin, внутренний — padding, линия — border."),
    l5("CSS margin, CSS padding, CSS border", "CSS margin, CSS padding, CSS border", "CSS margin, CSS padding, CSS border", "CSS margin, CSS padding, CSS border", "CSS margin, CSS padding, CSS border")),
  own("css", "hover",
    l5("CSS ölçü və hover", "CSS size and hover", "CSS boyut ve hover", "حجم CSS وhover", "Размер CSS и hover"),
    l5("Yazının ölçüsünü dəyiş və siçan üzərinə gələndə rəngi dəyiş.", "Change the text size and change the color when the pointer is over it.", "Yazının boyutunu değiştir ve imleç üzerine gelince rengi değiştir.", "غيّر حجم النص وغيّر اللون حين يمر المؤشر فوقه.", "Измените размер текста и цвет, когда указатель над ним."),
    l5("CSS font-size, CSS hover, CSS width", "CSS font-size, CSS hover, CSS width", "CSS font-size, CSS hover, CSS width", "CSS font-size, CSS hover, CSS width", "CSS font-size, CSS hover, CSS width")),
  own("sql", "select",
    l5("SQL SELECT: cədvəldən məlumat çıxarmaq", "SQL SELECT: read data from a table", "SQL SELECT: tablodan veri çıkarmak", "SQL SELECT: إخراج البيانات من جدول", "SQL SELECT: достать данные из таблицы"),
    l5("SELECT, FROM və WHERE ilə sətir oxu.", "Read rows with SELECT, FROM and WHERE.", "SELECT, FROM ve WHERE ile satır oku.", "اقرأ الصفوف بـ SELECT وFROM وWHERE.", "Читайте строки через SELECT, FROM и WHERE."),
    l5("SQL SELECT, SQL FROM, SQL WHERE", "SQL SELECT, SQL FROM, SQL WHERE", "SQL SELECT, SQL FROM, SQL WHERE", "SQL SELECT, SQL FROM, SQL WHERE", "SQL SELECT, SQL FROM, SQL WHERE")),
  own("sql", "sirala",
    l5("SQL ORDER BY və LIMIT", "SQL ORDER BY and LIMIT", "SQL ORDER BY ve LIMIT", "SQL ORDER BY وLIMIT", "SQL ORDER BY и LIMIT"),
    l5("Sətirləri ada görə düz və yalnız ilk beşini götür.", "Sort the rows by name and take only the first five.", "Satırları ada göre diz ve yalnız ilk beşini al.", "رتّب الصفوف بالاسم وخذ الخمسة الأولى فقط.", "Отсортируйте строки по имени и возьмите только первые пять."),
    l5("SQL ORDER BY, SQL LIMIT, SQL sıralama", "SQL ORDER BY, SQL LIMIT, SQL sort", "SQL ORDER BY, SQL LIMIT, SQL sıralama", "SQL ORDER BY, SQL LIMIT, ترتيب SQL", "SQL ORDER BY, SQL LIMIT, сортировка SQL")),
  own("sql", "say",
    l5("SQL COUNT: neçə sətir var", "SQL COUNT: how many rows", "SQL COUNT: kaç satır var", "SQL COUNT: كم صفاً", "SQL COUNT: сколько строк"),
    l5("COUNT sətirləri sayır. GROUP BY isə şəhər şəhər ayırır.", "COUNT counts rows. GROUP BY splits them by city.", "COUNT satırları sayar. GROUP BY ise şehir şehir ayırır.", "COUNT يعدّ الصفوف. GROUP BY يفصلها مدينة مدينة.", "COUNT считает строки. GROUP BY делит их по городам."),
    l5("SQL COUNT, SQL GROUP BY, sətir sayı", "SQL COUNT, SQL GROUP BY, row count", "SQL COUNT, SQL GROUP BY, satır sayısı", "SQL COUNT, SQL GROUP BY, عدد الصفوف", "SQL COUNT, SQL GROUP BY, число строк")),
];

export function isCourseHub(slug: string) {
  return Object.values(HUBS).some((hub) => hub.slug === slug);
}
export function findCourse(slug: string): CoursePage | null {
  return COURSE_PAGES.find((p) => p.slug === slug) ?? null;
}
export function isCourseSlug(slug: string) {
  return isCourseHub(slug) || !!findCourse(slug);
}
export function hubFor(slug: string): CourseKind | null {
  const hit = (Object.keys(HUBS) as CourseKind[]).find((kind) => HUBS[kind].slug === slug);
  return hit ?? findCourse(slug)?.kind ?? null;
}
export function pagesOf(kind: CourseKind) {
  return COURSE_PAGES.filter((p) => p.kind === kind);
}
