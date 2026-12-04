# Java Proqramlaşdırma Dərsliyi | Java Учебник | Java Tutorial

Website: https://nibrascode.com

Üç dildə Java öyrənmək üçün tam təlimat.
Полное руководство для изучения Java на трех языках.
Complete guide to learning Java in three languages.

---

## 📚 Dillər | Языки | Languages

### 🇦🇿 [Azərbaycan Dili](./docs/az/README.md)
- [Java nədir?](./docs/az/README.md#java-nədir)
- [Java nə üçün istifadə olunur?](./docs/az/README.md#java-nə-üçün-istifadə-olunur)
- [Java ilə nələr etmək olar?](./docs/az/README.md#java-ilə-nələr-etmək-olar)
- [Java öyrənmək çətindirmi?](./docs/az/README.md#java-öyrənmək-çətindirmi)
- [Java-nın üstünlükləri və çatışmazlıqları](./docs/az/README.md#java-nın-üstünlükləri-və-çatışmazlıqları)
- [Java sintaksisi və əsas anlayışlar](./docs/az/README.md#java-sintaksisi-və-əsas-anlayışlar)
- [Java kod nümunələri](./docs/az/README.md#java-kod-nümunələri)
- [Java haqqında tez-tez verilən suallar](./docs/az/README.md#java-haqqında-tez-tez-verilən-suallar)

### 🇷🇺 [Русский](./docs/ru/README.md)
- [Что такое Java?](./docs/ru/README.md#что-такое-java)
- [Для чего используется Java?](./docs/ru/README.md#для-чего-используется-java)
- [Что можно делать с Java?](./docs/ru/README.md#что-можно-делать-с-java)
- [Сложно ли изучать Java?](./docs/ru/README.md#сложно-ли-изучать-java)
- [Преимущества и недостатки Java](./docs/ru/README.md#преимущества-и-недостатки-java)
- [Синтаксис Java и основные понятия](./docs/ru/README.md#синтаксис-java-и-основные-понятия)
- [Примеры кода Java](./docs/ru/README.md#примеры-кода-java)
- [Часто задаваемые вопросы о Java](./docs/ru/README.md#часто-задаваемые-вопросы-о-java)

### 🇬🇧 [English](./docs/en/README.md)
- [What Is Java?](./docs/en/README.md#what-is-java)
- [What Is Java Used For?](./docs/en/README.md#what-is-java-used-for)
- [What Can You Do with Java?](./docs/en/README.md#what-can-you-do-with-java)
- [Is Java Difficult to Learn?](./docs/en/README.md#is-java-difficult-to-learn)
- [Advantages and Disadvantages of Java](./docs/en/README.md#advantages-and-disadvantages-of-java)
- [Java Syntax and Basic Concepts](./docs/en/README.md#java-syntax-and-basic-concepts)
- [Java Code Examples](./docs/en/README.md#java-code-examples)
- [Frequently Asked Questions About Java](./docs/en/README.md#frequently-asked-questions-about-java)

---

## 📁 Repository Structure

```
.
├── README.md (this file)
├── docs/
│   ├── az/
│   │   ├── README.md (Azərbaycan dili)
│   │   ├── syntax.md
│   │   ├── examples.md
│   │   └── faq.md
│   ├── ru/
│   │   ├── README.md (Русский)
│   │   ├── syntax.md
│   │   ├── examples.md
│   │   └── faq.md
│   └── en/
│       ├── README.md (English)
│       ├── syntax.md
│       ├── examples.md
│       └── faq.md
└── src/
    └── examples/ (Java code examples)
```

---

## 🚀 Quick Start

Choose your language and start learning:

1. **Azərbaycan**: `docs/az/README.md` dən başlayın
2. **Русский**: Начните с `docs/ru/README.md`
3. **English**: Start with `docs/en/README.md`

---

## 📝 License

This project is open source and available under the MIT License.

## SEO guard (template pages)

In Dec 2026 about 3 500 near-identical Arabic verb pages (generated from the Nibras Arabic app data) made Google
stop showing the whole site; they were removed and now answer `410 Gone` (`server/middleware/gone.ts`).
To keep that from happening again, `npm run build` runs `scripts/seo-guard.mjs`:

- **Forbidden patterns** (`scripts/seo-guard.baseline.json` → `forbidden`) must never be in `public/sitemap.xml`.
- **Growth limit:** a route pattern (first path segment, locale removed) may not grow by more than 200 sitemap URLs
  against the baseline, and a new pattern may not start with more than 200. Smaller jumps (>50) print a warning.
  If the growth is real, hand-written content, check it and run `node scripts/seo-guard.mjs --update-baseline`.
- **Thin / near-duplicate check:** `node scripts/seo-guard.mjs --url http://localhost:4173` (after `vite preview`) samples
  pages of every pattern with more than 50 URLs and fails if the median main text is under 600 characters or the
  pages share more than 60% of their text. Run it before adding any generated page family.

Rule of thumb: never put pages generated from a dataset into the sitemap unless each page has its own
substantial text, and add them in small batches.
