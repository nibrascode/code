/* Nibras Code — Rust Knowledge Base App */
(function(){
  const DB = window.RUST_KB_DB;
  if (!DB) return;

    const pageDefaultLang = document.documentElement.getAttribute('data-default-lang') || 'az';
    const state = {
      lang: DB.i18n.languages[pageDefaultLang] ? pageDefaultLang : 'az',
      section: 'home',
      articleSlug: null,
      docCategory: 'ALL',
      docDifficulty: 'ALL',
      bookmarksOnly: false,
      cmdCategory: 'all',
      cmdQuery: '',
      selectedCmdId: DB.commands[0].id,
      errQuery: '',
      exDifficulty: 'ALL',
      revealedExercises: {},
      exTab: 'exercises',
      quizAnswers: {},
      glossaryQuery: '',
      bookmarks: {},
      roadmapDone: {},
      doneArticles: {},
      doneExercises: {},
      quizBest: 0,
      theme: 'dark',
      term3d: true
    };

    try {
      if (!document.documentElement.hasAttribute('data-default-lang')) {
        const savedLang = localStorage.getItem('nc_rust_lang');
        if (savedLang && DB.i18n.languages[savedLang]) state.lang = savedLang;
      }
      state.bookmarks = JSON.parse(localStorage.getItem('nc_rust_bookmarks') || '{}');
      state.roadmapDone = JSON.parse(localStorage.getItem('nc_rust_roadmap') || '{}');
      state.doneArticles = JSON.parse(localStorage.getItem('nc_rust_done_articles') || '{}');
      state.doneExercises = JSON.parse(localStorage.getItem('nc_rust_done_exercises') || '{}');
      state.quizBest = Number(localStorage.getItem('nc_rust_quiz_best') || '0') || 0;
      const siteTheme = localStorage.getItem('nibras_theme_v2');
      state.theme = siteTheme === 'light' ? 'light' : 'dark';
      const saved3d = localStorage.getItem('nc_rust_term3d');
      if (saved3d !== null) state.term3d = saved3d === '1';
    } catch (e) {}

    function savePrefs() {
      try {
        localStorage.setItem('nc_rust_lang', state.lang);
        localStorage.setItem('nc_rust_bookmarks', JSON.stringify(state.bookmarks));
        localStorage.setItem('nc_rust_roadmap', JSON.stringify(state.roadmapDone));
        localStorage.setItem('nc_rust_done_articles', JSON.stringify(state.doneArticles));
        localStorage.setItem('nc_rust_done_exercises', JSON.stringify(state.doneExercises));
        localStorage.setItem('nc_rust_quiz_best', String(state.quizBest));
        localStorage.setItem('nibras_theme_v2', state.theme);
        localStorage.setItem('nc_rust_theme', state.theme);
        localStorage.setItem('nc_rust_term3d', state.term3d ? '1' : '0');
      } catch (e) {}
    }

    function applyTheme() {
      const isLight = state.theme === 'light';
      const root = document.documentElement;
      root.classList.toggle('light', isLight);
      root.classList.toggle('dark', !isLight);
      root.setAttribute('data-theme', isLight ? 'light' : 'dark');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', isLight ? '#ffffff' : '#10203a');
    }

    function getMasteryStats() {
      const artDone = Object.values(state.doneArticles).filter(Boolean).length;
      const exDone = Object.values(state.doneExercises).filter(Boolean).length;
      const rmTotal = DB.roadmap.reduce((acc, st) => acc + st.articles.length, 0);
      const rmDone = Object.values(state.roadmapDone).filter(Boolean).length;
      const total = DB.articles.length + DB.exercises.length + rmTotal;
      const done = artDone + exDone + rmDone;
      const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
      return { artDone, exDone, rmDone, rmTotal, total, done, pct };
    }

    function t(obj) {
      if (!obj) return '';
      return obj[state.lang] || obj.en || '';
    }
    function ui(key) { return t(DB.i18n.ui[key]); }
    function navLabel(key) { return t(DB.i18n.ui.nav[key]); }

    function escHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    // Syntax highlighter implementing exact requested terminal color palette
    function highlightLine(raw, lang) {
      if (lang === 'error') {
        let s = escHtml(raw);
        if (/^error(\[E\d+\])?:/.test(raw.trim())) return '<span class="tok-err">' + s + '</span>';
        if (/^\s*\d*\s*\|/.test(raw)) return s.replace(/(\^+|\-+)/g, '<span class="tok-err">$1</span>');
        return '<span class="tok-op">' + s + '</span>';
      }
      if (lang === 'bash') {
        let s = escHtml(raw);
        if (raw.trim().startsWith('#')) return '<span class="tok-com">' + s + '</span>';
        s = s.replace(/(".*?"|'.*?')/g, '<span class="tok-str">$1</span>');
        s = s.replace(/\b(cargo|rustc|rustup|rustfmt|rustdoc|curl|sh)\b/g, '<span class="tok-kw">$1</span>');
        s = s.replace(/(\s--?[a-zA-Z0-9_-]+)/g, '<span class="tok-type">$1</span>');
        return s;
      }
      if (lang === 'toml') {
        let s = escHtml(raw);
        if (raw.trim().startsWith('#')) return '<span class="tok-com">' + s + '</span>';
        if (/^\s*\[.*\]/.test(raw)) return '<span class="tok-kw">' + s + '</span>';
        s = s.replace(/(".*?")/g, '<span class="tok-str">$1</span>');
        s = s.replace(/\b(true|false)\b/g, '<span class="tok-num">$1</span>');
        return s;
      }
      // Rust tokenizer (safe single-pass)
      const tokens = [];
      let i = 0;
      const n = raw.length;
      const keywords = new Set(['fn','let','mut','const','pub','use','mod','struct','enum','impl','trait','for','in','while','loop','if','else','match','return','break','continue','async','await','move','unsafe','extern','type','where','as','ref','crate','self','Self','super','macro_rules','true','false']);
      const types = new Set(['i8','i16','i32','i64','i128','isize','u8','u16','u32','u64','u128','usize','f32','f64','bool','char','str','String','Vec','Option','Result','Some','None','Ok','Err','Box','Rc','Arc','RefCell','Mutex','RwLock','HashMap','Router','Json','State','File','BufReader']);
      while (i < n) {
        if (raw[i] === '/' && raw[i+1] === '/') {
          tokens.push('<span class="tok-com">' + escHtml(raw.slice(i)) + '</span>');
          break;
        }
        if (raw[i] === '"') {
          let j = i + 1;
          while (j < n && (raw[j] !== '"' || raw[j-1] === '\\')) j++;
          j = Math.min(n, j + 1);
          tokens.push('<span class="tok-str">' + escHtml(raw.slice(i, j)) + '</span>');
          i = j; continue;
        }
        if (raw[i] === '#' && raw[i+1] === '[') {
          let j = raw.indexOf(']', i);
          if (j === -1) j = n - 1;
          tokens.push('<span class="tok-mac">' + escHtml(raw.slice(i, j + 1)) + '</span>');
          i = j + 1; continue;
        }
        if (/[0-9]/.test(raw[i]) && (i === 0 || !/[a-zA-Z0-9_]/.test(raw[i-1]))) {
          let j = i;
          while (j < n && /[0-9_.a-zA-Z]/.test(raw[j])) j++;
          tokens.push('<span class="tok-num">' + escHtml(raw.slice(i, j)) + '</span>');
          i = j; continue;
        }
        if (/[a-zA-Z_]/.test(raw[i])) {
          let j = i;
          while (j < n && /[a-zA-Z0-9_]/.test(raw[j])) j++;
          const word = raw.slice(i, j);
          if (raw[j] === '!') {
            tokens.push('<span class="tok-mac">' + escHtml(word + '!') + '</span>');
            i = j + 1; continue;
          } else if (keywords.has(word)) {
            tokens.push('<span class="tok-kw">' + escHtml(word) + '</span>');
          } else if (types.has(word) || /^[A-Z][a-zA-Z0-9]*$/.test(word)) {
            tokens.push('<span class="tok-type">' + escHtml(word) + '</span>');
          } else if (raw[j] === '(') {
            tokens.push('<span class="tok-fn">' + escHtml(word) + '</span>');
          } else {
            tokens.push(escHtml(word));
          }
          i = j; continue;
        }
        if ("+-*/%=&|<>!?:;".includes(raw[i])) {
          tokens.push('<span class="tok-op">' + escHtml(raw[i]) + '</span>');
          i++; continue;
        }
        tokens.push(escHtml(raw[i]));
        i++;
      }
      return tokens.join('');
    }

    let termCounter = 0;
    function renderTerminal(code, lang, title, output, isCmd) {
      const id = 'term-' + (++termCounter);
      const lines = String(code).split('\n');
      const isLong = lines.length > 9;
      const rows = lines.map((line, idx) =>
        `<tr><td class="term-ln">${idx + 1}</td><td class="term-code">${highlightLine(line, lang || 'rust')}</td></tr>`
      ).join('');
      const copyLabel = isCmd ? ui('copyCmd') : ui('copyCode');
      const isRustCode = !isCmd && (!lang || lang === 'rust');
      return `
        <div class="term-scene">
          <div class="term-box" data-code-raw="${encodeURIComponent(code)}">
            <div class="term-glare"></div>
            <div class="term-header">
              <div class="flex items-center gap-2 min-w-0">
                <span class="flex gap-1.5 shrink-0">
                  <span class="term-dot bg-rose-500"></span>
                  <span class="term-dot bg-amber-400"></span>
                  <span class="term-dot bg-emerald-400"></span>
                </span>
                <span class="term-3d-pill shrink-0">3D</span>
                <span class="font-mono text-[11px] text-slate-300 truncate">${escHtml(title || (lang || 'rust').toUpperCase())}</span>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${isLong ? `<button type="button" data-expand-target="${id}" class="expand-btn term-btn-3d px-2 py-1 text-[11px] font-mono rounded bg-[#181D27] border border-[#2C364A] text-slate-300 hover:text-white">${escHtml(ui('expand'))}</button>` : ''}
                ${isRustCode ? `<button type="button" data-run-rust="${encodeURIComponent(String(code))}" title="${escHtml(ui('runPlaygroundTitle'))}" class="term-btn-3d px-2 py-1 text-[11px] font-mono rounded bg-[#13221C] border border-emerald-500/40 text-emerald-300 hover:border-emerald-400 hover:text-emerald-200">▶ ${escHtml(ui('runPlayground'))}</button>` : ''}
                <button type="button" data-copy-text="${encodeURIComponent(code)}" class="copy-btn term-btn-3d px-2.5 py-1 text-[11px] font-mono rounded bg-[#181D27] border border-[#2C364A] text-orange-300 hover:border-orange-500/60 hover:text-orange-200">${escHtml(copyLabel)}</button>
              </div>
            </div>
            <div id="${id}" class="term-body ${isLong ? 'collapsed' : ''}">
              <table class="term-table"><tbody>${rows}</tbody></table>
            </div>
            ${output ? `<div class="term-output"><div class="text-[10px] uppercase tracking-wider text-slate-500 mb-1">${escHtml(ui('output'))}</div><pre class="font-mono whitespace-pre-wrap text-emerald-300/90">${escHtml(output)}</pre></div>` : ''}
          </div>
        </div>`;
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), 1800);
    }

    function copyText(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('✓ ' + ui('copied'))).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('✓ ' + ui('copied')); } catch (e) {}
      document.body.removeChild(ta);
    }

    function diffBadge(diff) {
      const map = {
        beginner: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
        intermediate: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
        advanced: 'bg-purple-500/15 text-purple-300 border-purple-500/30'
      };
      return `<span class="text-[11px] font-mono px-2 py-0.5 rounded border ${map[diff] || ''}">${escHtml(ui(diff))}</span>`;
    }

    function applyLocaleMeta() {
      const meta = DB.i18n.languages[state.lang];
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
      const seo = DB.i18n.seo[state.lang];
      document.title = seo.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', seo.description);
      const brandSub = document.getElementById('brand-sub');
      if (brandSub) brandSub.textContent = ui('brandSub');
      const tabText = {
        az: { home: 'Ana səhifə', apps: 'Tətbiqlər', tools: 'Alətlər', about: 'Haqqında', sections: 'Bölmələr', search: 'Axtar', close: 'Bağla' },
        en: { home: 'Home', apps: 'Apps', tools: 'Tools', about: 'About', sections: 'Sections', search: 'Search', close: 'Close' },
        tr: { home: 'Ana sayfa', apps: 'Uygulamalar', tools: 'Araçlar', about: 'Hakkında', sections: 'Bölümler', search: 'Ara', close: 'Kapat' },
        ar: { home: 'الرئيسية', apps: 'التطبيقات', tools: 'الأدوات', about: 'حول', sections: 'الأقسام', search: 'بحث', close: 'إغلاق' },
        ru: { home: 'Главная', apps: 'Приложения', tools: 'Инструменты', about: 'О нас', sections: 'Разделы', search: 'Поиск', close: 'Закрыть' }
      }[state.lang] || null;
      if (tabText) {
        const setSpan = (id, text) => { const el = document.querySelector('#' + id + ' span'); if (el) el.textContent = text; };
        setSpan('rust-tab-home', tabText.home);
        setSpan('rust-tab-apps', tabText.apps);
        setSpan('rust-tab-tools', tabText.tools);
        setSpan('rust-tab-about', tabText.about);
        const sec = document.getElementById('rust-sections-label');
        if (sec) sec.textContent = tabText.sections;
        const sb = document.getElementById('rust-search-btn');
        if (sb) sb.setAttribute('aria-label', tabText.search);
        const sc = document.getElementById('rust-search-close');
        if (sc) sc.setAttribute('aria-label', tabText.close);
        const prefix = state.lang === 'az' ? '' : '/' + state.lang;
        const homeTab = document.getElementById('rust-tab-home');
        if (homeTab) homeTab.setAttribute('href', prefix || '/');
        const appsTab = document.getElementById('rust-tab-apps');
        if (appsTab) appsTab.setAttribute('href', prefix + '/apps');
        const toolsTab = document.getElementById('rust-tab-tools');
        if (toolsTab) toolsTab.setAttribute('href', prefix + '/tools');
        const aboutTab = document.getElementById('rust-tab-about');
        if (aboutTab) aboutTab.setAttribute('href', prefix + '/about');
      }
      document.querySelectorAll('.rust-playground-btn').forEach(btn => {
        btn.textContent = '▶ ' + ui('runnerTitle');
        btn.setAttribute('title', ui('runnerTitle'));
      });
      document.getElementById('global-search').placeholder = ui('searchPlaceholder') + ' (/ , Ctrl+K)';
      const home = state.lang === 'az' ? '/' : '/' + state.lang;
      const brand = document.getElementById('brand-home-btn');
      if (brand) brand.setAttribute('href', home);
      const backLink = document.getElementById('site-back-link');
      if (backLink) backLink.href = home;
      const mobileSite = document.getElementById('mobile-site-link');
      if (mobileSite) mobileSite.setAttribute('href', home);
    }

    let langMenuOpen = false;
    function setLangMenu(open) {
      langMenuOpen = !!open;
      const btn = document.getElementById('rust-lang-toggle');
      const pop = document.getElementById('rust-lang-pop');
      if (btn) btn.setAttribute('aria-expanded', langMenuOpen ? 'true' : 'false');
      if (pop) pop.hidden = !langMenuOpen;
    }
    function openRustSearch() {
      const panel = document.getElementById('rust-search-panel');
      const btn = document.getElementById('rust-search-btn');
      if (!panel) return;
      panel.hidden = false;
      panel.classList.remove('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      const input = document.getElementById('global-search');
      if (input) { input.focus(); input.select(); }
    }
    function closeRustSearch() {
      const panel = document.getElementById('rust-search-panel');
      const btn = document.getElementById('rust-search-btn');
      if (!panel) return;
      panel.hidden = true;
      panel.classList.add('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
    function renderLangSwitcher() {
      const wrap = document.getElementById('lang-switcher');
      if (!wrap) return;
      const current = DB.i18n.languages[state.lang];
      const items = Object.keys(DB.i18n.languages).map(code => {
        const meta = DB.i18n.languages[code];
        const active = code === state.lang;
        return `<button type="button" role="option" aria-selected="${active ? 'true' : 'false'}" data-set-lang="${code}" class="rust-lang-option ${active ? 'is-active' : ''}"><span>${escHtml(meta.name)}</span><b>${escHtml(meta.short)}</b></button>`;
      }).join('');
      wrap.innerHTML = `<button type="button" id="rust-lang-toggle" class="rust-lang-toggle" aria-haspopup="listbox" aria-expanded="${langMenuOpen ? 'true' : 'false'}" aria-label="${escHtml(current.name)}"><span>${escHtml(current.short)}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div id="rust-lang-pop" class="rust-lang-pop" role="listbox" ${langMenuOpen ? '' : 'hidden'}>${items}</div>`;
    }

    const NAV_KEYS = ['home','learn','docs','commands','examples','projects','exercises','errors','cheatsheets','reference','glossary','roadmap','playground'];
    function renderSidebar() {
      const navHtml = NAV_KEYS.map(k => {
        const active = state.section === k;
        return `<button type="button" data-nav="${k}" class="w-full text-start px-3 py-1.5 rounded-lg text-xs sm:text-[13px] transition ${active ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30 font-medium' : 'text-slate-400 hover:text-slate-100 hover:bg-[#141923]'}">${escHtml(navLabel(k))}</button>`;
      }).join('');
      document.getElementById('sidebar-nav').innerHTML = navHtml;
      document.getElementById('mobile-nav').innerHTML = navHtml;
      document.getElementById('sidebar-cats-title').textContent = ui('allCategories');
      const ms = getMasteryStats();
      const progEl = document.getElementById('sidebar-progress');
      if (progEl) {
        progEl.innerHTML = `
          <div class="flex items-center justify-between text-[11px] font-mono mb-1.5">
            <span class="text-slate-400">${escHtml(ui('masteryProgress'))}</span>
            <span class="text-orange-400 font-bold">${ms.pct}%</span>
          </div>
          <div class="h-1.5 rounded-full bg-[#181D27] overflow-hidden mb-2">
            <div class="h-full bg-gradient-to-r from-orange-500 to-emerald-400" style="width:${ms.pct}%"></div>
          </div>
          <div class="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>${escHtml(ui('articlesDone'))}: ${ms.artDone}/${DB.articles.length}</span>
            <span>${escHtml(ui('exercisesDone'))}: ${ms.exDone}/${DB.exercises.length}</span>
          </div>
          <div class="text-[10px] font-mono text-emerald-400/90 mt-1">${escHtml(ui('quizBest'))}: ${state.quizBest}/${DB.quiz.length}</div>
        `;
      }
      document.getElementById('sidebar-cats').innerHTML = Object.keys(DB.i18n.categories).map(c =>
        `<button type="button" data-jump-cat="${c}" class="w-full text-start px-2.5 py-1 rounded text-[11px] text-slate-400 hover:text-orange-300 hover:bg-[#141923] truncate">${escHtml(t(DB.i18n.categories[c]))}</button>`
      ).join('');
    }

    function renderHome() {
      const catCards = Object.keys(DB.i18n.categories).map(code => {
        const count = DB.articles.filter(a => a.category === code).length;
        return `<button type="button" data-jump-cat="${code}" class="text-start p-3.5 rounded-xl bg-[#12151C] border border-[#1E2430] hover:border-orange-500/50 transition group">
          <div class="flex items-center justify-between mb-1">
            <span class="font-mono text-xs text-orange-400 font-bold">${code}</span>
            <span class="font-mono text-[11px] text-slate-500">${count}</span>
          </div>
          <div class="text-sm font-medium text-slate-100 group-hover:text-orange-300">${escHtml(t(DB.i18n.categories[code]))}</div>
        </button>`;
      }).join('');

      return `
        <section class="space-y-8">
          <div class="p-6 sm:p-8 rounded-2xl bg-[#12151C] border border-[#1E2430]">
            <div class="inline-block font-mono text-[11px] text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2.5 py-1 rounded-full mb-4">${escHtml(ui('heroBadge'))}</div>
            <h1 class="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3">${escHtml(ui('heroTitle'))}</h1>
            <p class="text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed mb-6">${escHtml(ui('heroSubtitle'))}</p>
            <div class="flex flex-wrap gap-3">
              <button type="button" data-nav="learn" class="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-400 text-black font-semibold text-sm">${escHtml(ui('startLearning'))}</button>
              <button type="button" data-nav="commands" class="px-4 py-2 rounded-lg bg-[#181D27] border border-[#2A3346] hover:border-orange-500/50 text-slate-200 font-medium text-sm">${escHtml(ui('exploreCommands'))}</button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]"><div class="font-mono text-2xl font-bold text-white">${DB.articles.length}</div><div class="text-xs text-slate-400 mt-0.5">${escHtml(ui('statsArticles'))}</div></div>
            <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]"><div class="font-mono text-2xl font-bold text-orange-400">${DB.commands.length}</div><div class="text-xs text-slate-400 mt-0.5">${escHtml(ui('statsCommands'))}</div></div>
            <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]"><div class="font-mono text-2xl font-bold text-cyan-400">${Object.keys(DB.diagrams).length}</div><div class="text-xs text-slate-400 mt-0.5">${escHtml(ui('statsDiagrams'))}</div></div>
            <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]"><div class="font-mono text-2xl font-bold text-emerald-400">5</div><div class="text-xs text-slate-400 mt-0.5">${escHtml(ui('statsLanguages'))}</div></div>
          </div>

          ${renderTerminal(
            'curl --proto \'=https\' --tlsv1.2 -sSf https://sh.rustup.rs | sh\ncargo new nibras_rust_app && cd nibras_rust_app\ncargo run',
            'bash',
            'Quick Start · rustup + cargo',
            '   Compiling nibras_rust_app v0.1.0\n    Finished `dev` profile in 0.32s\nHello, world!',
            true
          )}

          <div>
            <h2 class="text-lg font-semibold text-white mb-3">${escHtml(ui('allCategories'))} (A–K)</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${catCards}</div>
          </div>
        </section>`;
    }

    function renderLearn() {
      const levels = ['beginner', 'intermediate', 'advanced'];
      return `<section class="space-y-6">
        <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('learn'))}</h1>
        ${levels.map(lvl => {
          const list = DB.articles.filter(a => a.difficulty === lvl);
          return `<div class="space-y-3">
            <div class="flex items-center gap-2">${diffBadge(lvl)}<span class="text-xs font-mono text-slate-500">(${list.length})</span></div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${list.map(a => `<button type="button" data-open-article="${a.slug}" class="text-start p-4 rounded-xl bg-[#12151C] border border-[#1E2430] hover:border-orange-500/50 transition">
                <div class="text-[11px] font-mono text-orange-400 mb-1">${escHtml(t(DB.i18n.categories[a.category]))}</div>
                <div class="font-semibold text-sm text-white mb-1">${escHtml(t(a.title))}</div>
                <div class="text-xs text-slate-400 line-clamp-2">${escHtml(t(a.description))}</div>
              </button>`).join('')}
            </div>
          </div>`;
        }).join('')}
      </section>`;
    }

    function renderArticleReader(slug) {
      const idx = DB.articles.findIndex(a => a.slug === slug);
      const a = DB.articles[idx];
      if (!a) return renderDocsList();
      const prev = idx > 0 ? DB.articles[idx - 1] : null;
      const next = idx < DB.articles.length - 1 ? DB.articles[idx + 1] : null;
      const diag = a.diagramId ? DB.diagrams[a.diagramId] : null;
      const isBm = !!state.bookmarks[a.slug];
      const isDone = !!state.doneArticles[a.slug];

      return `<article class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" data-nav="docs" class="hover:text-orange-300">${escHtml(navLabel('docs'))}</button>
            <span>/</span>
            <span class="text-orange-400">${escHtml(t(DB.i18n.categories[a.category]))}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-toggle-done-art="${a.slug}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] ${isDone ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-[#12151C] border-[#1E2430] text-slate-300 hover:border-emerald-500/40'}">${isDone ? escHtml(ui('completed')) : escHtml(ui('markDone'))}</button>
            <button type="button" data-toggle-bm="${a.slug}" class="px-2.5 py-1 rounded-lg border font-mono text-[11px] ${isBm ? 'bg-orange-500/20 border-orange-500/50 text-orange-300' : 'bg-[#12151C] border-[#1E2430] text-slate-300'}">${isBm ? '★ ' + escHtml(ui('bookmarked')) : '☆ ' + escHtml(ui('bookmark'))}</button>
          </div>
        </div>

        <header class="pb-4 border-b border-[#1E2430]">
          <div class="flex flex-wrap items-center gap-2 mb-2">
            ${diffBadge(a.difficulty)}
            <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-[#12151C] border border-[#1E2430] text-slate-300">${escHtml(a.versionCompatibility)}</span>
            <span class="font-mono text-[11px] text-slate-500">${escHtml(ui('verified'))}: ${escHtml(a.lastVerified)}</span>
          </div>
          <h1 class="text-2xl sm:text-3xl font-bold text-white leading-snug mb-2">${escHtml(t(a.title))}</h1>
          <p class="text-slate-400 text-sm sm:text-base">${escHtml(t(a.description))}</p>
        </header>

        <div class="space-y-4 text-slate-200 text-sm sm:text-[15px] leading-relaxed">
          ${(a.content[state.lang] || a.content.en).map(p => `<p>${escHtml(p)}</p>`).join('')}
        </div>

        ${diag ? `<figure class="p-4 rounded-xl bg-[#101318] border border-[#1E2430] space-y-2.5">
          <div class="text-xs font-mono text-cyan-300 font-semibold">${escHtml(t(diag.title))}</div>
          <div class="overflow-x-auto">${diag.svg}</div>
          <figcaption class="text-xs text-slate-400 leading-relaxed">${escHtml(t(diag.caption))}</figcaption>
        </figure>` : ''}

        ${(a.codeExamples || []).map(ex => renderTerminal(ex.code, ex.lang, t(ex.label), ex.output, ex.lang === 'bash')).join('')}

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#1E2430]">
          <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]">
            <div class="text-xs font-mono uppercase text-slate-400 mb-2">${escHtml(ui('relatedArticles'))}</div>
            <div class="space-y-1.5">
              ${(a.relatedArticles || []).map(rs => {
                const ra = DB.articles.find(x => x.slug === rs);
                return ra ? `<button type="button" data-open-article="${ra.slug}" class="block text-start text-xs text-orange-300 hover:underline">→ ${escHtml(t(ra.title))}</button>` : '';
              }).join('')}
            </div>
          </div>
          <div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]">
            <div class="text-xs font-mono uppercase text-slate-400 mb-2">${escHtml(ui('relatedCommands'))} & ${escHtml(ui('officialRefs'))}</div>
            <div class="flex flex-wrap gap-1.5 mb-3">
              ${(a.relatedCommands || []).map(cid => {
                const rc = DB.commands.find(x => x.id === cid);
                return rc ? `<button type="button" data-open-cmd="${rc.id}" class="font-mono text-[11px] px-2 py-0.5 rounded bg-[#080A0D] border border-[#242C3D] text-cyan-300 hover:border-cyan-400">${escHtml(rc.command)}</button>` : '';
              }).join('')}
            </div>
            <div class="space-y-1">
              ${(a.officialRefs || []).map(ref => `<a href="${escHtml(ref.url)}" target="_blank" rel="noopener noreferrer" class="block text-xs text-blue-400 hover:underline">↗ ${escHtml(ref.label)}</a>`).join('')}
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 pt-4 border-t border-[#1E2430]">
          ${prev ? `<button type="button" data-open-article="${prev.slug}" class="px-3 py-2 rounded-lg bg-[#12151C] border border-[#1E2430] hover:border-orange-500/50 text-xs text-slate-200 text-start">← ${escHtml(ui('previous'))}: ${escHtml(t(prev.title).slice(0, 34))}…</button>` : '<span></span>'}
          ${next ? `<button type="button" data-open-article="${next.slug}" class="px-3 py-2 rounded-lg bg-[#12151C] border border-[#1E2430] hover:border-orange-500/50 text-xs text-slate-200 text-end">${escHtml(ui('next'))}: ${escHtml(t(next.title).slice(0, 34))}… →</button>` : '<span></span>'}
        </div>
      </article>`;
    }

    function renderDocsList() {
      const filtered = DB.articles.filter(a => {
        if (state.docCategory !== 'ALL' && a.category !== state.docCategory) return false;
        if (state.docDifficulty !== 'ALL' && a.difficulty !== state.docDifficulty) return false;
        if (state.bookmarksOnly && !state.bookmarks[a.slug]) return false;
        return true;
      });
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('docs'))}</h1>
          <button type="button" id="toggle-bm-only" class="px-3 py-1.5 rounded-lg border text-xs font-mono ${state.bookmarksOnly ? 'bg-orange-500/20 border-orange-500/50 text-orange-300' : 'bg-[#12151C] border-[#1E2430] text-slate-300'}">★ ${escHtml(ui('bookmarksOnly'))}</button>
        </div>
        <div class="flex flex-wrap gap-2">
          <select id="doc-cat-filter" class="bg-[#101318] border border-[#1E2430] rounded-lg px-3 py-1.5 text-xs text-slate-200">
            <option value="ALL">${escHtml(ui('allCategories'))}</option>
            ${Object.keys(DB.i18n.categories).map(c => `<option value="${c}" ${state.docCategory===c?'selected':''}>${escHtml(t(DB.i18n.categories[c]))}</option>`).join('')}
          </select>
          <select id="doc-diff-filter" class="bg-[#101318] border border-[#1E2430] rounded-lg px-3 py-1.5 text-xs text-slate-200">
            <option value="ALL">${escHtml(ui('allLevels'))}</option>
            ${['beginner','intermediate','advanced'].map(d => `<option value="${d}" ${state.docDifficulty===d?'selected':''}>${escHtml(ui(d))}</option>`).join('')}
          </select>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${filtered.length ? filtered.map(a => `<button type="button" data-open-article="${a.slug}" class="text-start p-4 rounded-xl bg-[#12151C] border border-[#1E2430] hover:border-orange-500/50 transition flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between gap-2 mb-2">
                <span class="font-mono text-[11px] text-orange-400">${escHtml(t(DB.i18n.categories[a.category]))}</span>
                ${diffBadge(a.difficulty)}
              </div>
              <h2 class="font-semibold text-sm sm:text-base text-white mb-1.5">${escHtml(t(a.title))}</h2>
              <p class="text-xs text-slate-400 leading-relaxed">${escHtml(t(a.description))}</p>
            </div>
            <div class="mt-3 pt-2.5 border-t border-[#1A202C] flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>${escHtml(a.versionCompatibility)}</span>
              <span>${state.bookmarks[a.slug] ? '★' : '→'}</span>
            </div>
          </button>`).join('') : `<div class="col-span-2 p-8 text-center text-sm text-slate-500">${escHtml(ui('noResults'))}</div>`}
        </div>
      </section>`;
    }

    function renderCommands() {
      const q = state.cmdQuery.trim().toLowerCase();
      const filtered = DB.commands.filter(c => {
        if (state.cmdCategory !== 'all' && c.category !== state.cmdCategory) return false;
        if (!q) return true;
        const hay = [c.command, c.syntax, ...Object.values(c.summary), ...Object.values(c.explanation)].join(' ').toLowerCase();
        return hay.includes(q);
      });
      const sel = filtered.find(c => c.id === state.selectedCmdId) || filtered[0] || null;
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('commands'))} <span class="font-mono text-sm text-orange-400">(${filtered.length})</span></h1>
          <input id="cmd-search" type="search" value="${escHtml(state.cmdQuery)}" placeholder="cargo, rustc, rustup..." class="bg-[#101318] border border-[#1E2430] rounded-lg px-3 py-1.5 text-xs text-slate-100 w-56" />
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${Object.keys(DB.i18n.cmdCategories).map(cat => `<button type="button" data-cmd-cat="${cat}" class="px-2.5 py-1 rounded-lg font-mono text-[11px] border ${state.cmdCategory===cat ? 'bg-orange-500 text-black border-orange-500 font-bold' : 'bg-[#12151C] border-[#1E2430] text-slate-400 hover:text-white'}">${escHtml(t(DB.i18n.cmdCategories[cat]))}</button>`).join('')}
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-4 space-y-1.5 max-h-[640px] overflow-y-auto pe-1">
            ${filtered.map(c => `<button type="button" data-select-cmd="${c.id}" class="w-full text-start p-3 rounded-xl border transition ${sel && sel.id===c.id ? 'bg-[#171C26] border-orange-500/60' : 'bg-[#12151C] border-[#1E2430] hover:border-slate-600'}">
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-xs font-bold text-orange-300">${escHtml(c.command)}</span>
                <span class="font-mono text-[10px] text-slate-500">${escHtml(c.category)}</span>
              </div>
              <div class="text-xs text-slate-400 mt-1 line-clamp-2">${escHtml(t(c.summary))}</div>
            </button>`).join('') || `<div class="p-4 text-xs text-slate-500">${escHtml(ui('noResults'))}</div>`}
          </div>
          <div class="lg:col-span-8">
            ${sel ? `<div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="font-mono text-xl font-bold text-white">${escHtml(sel.command)}</h2>
                <span class="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">${escHtml(sel.stability)}</span>
              </div>
              <p class="text-sm text-slate-200">${escHtml(t(sel.summary))}</p>
              <p class="text-xs text-slate-400 leading-relaxed">${escHtml(t(sel.explanation))}</p>
              ${renderTerminal(sel.syntax, 'bash', ui('syntax'), null, true)}
              <div class="text-xs"><span class="font-mono text-slate-400">${escHtml(ui('parameters'))}:</span> <span class="text-slate-200">${escHtml(t(sel.parameters))}</span></div>
              <div>
                <div class="text-xs font-mono uppercase text-slate-400 mb-2">${escHtml(ui('flags'))}</div>
                <div class="space-y-1.5">
                  ${sel.flags.map(fl => `<div class="p-2.5 rounded-lg bg-[#080A0D] border border-[#1E2430] flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                    <code class="text-xs text-cyan-300 font-semibold shrink-0">${escHtml(fl.flag)}</code>
                    <span class="text-xs text-slate-300">${escHtml(t(fl.desc))}</span>
                  </div>`).join('')}
                </div>
              </div>
              ${renderTerminal(sel.examples.join('\n'), 'bash', sel.command + ' · examples', sel.expectedOutput, true)}
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30">
                  <div class="text-[11px] font-mono text-rose-300 mb-1">${escHtml(ui('commonErrors'))}</div>
                  <div class="text-xs text-slate-200 font-mono">${escHtml(t(sel.commonError))}</div>
                </div>
                <div class="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                  <div class="text-[11px] font-mono text-emerald-300 mb-1">${escHtml(ui('solution'))}</div>
                  <div class="text-xs text-slate-200">${escHtml(t(sel.solution))}</div>
                </div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1E2430]">
                <div class="flex flex-wrap gap-1.5">
                  ${(sel.related || []).map(rid => {
                    const rc = DB.commands.find(x => x.id === rid);
                    return rc ? `<button type="button" data-select-cmd="${rc.id}" class="font-mono text-[11px] px-2 py-0.5 rounded bg-[#080A0D] border border-[#242C3D] text-orange-300">${escHtml(rc.command)}</button>` : '';
                  }).join('')}
                </div>
                <a href="${escHtml(sel.officialUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs text-blue-400 hover:underline">↗ ${escHtml(ui('officialRefs'))}</a>
              </div>
            </div>` : ''}
          </div>
        </div>
      </section>`;
    }

    function renderExamples() {
      return `<section class="space-y-6">
        <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('examples'))}</h1>
        ${DB.articles.map(a => (a.codeExamples || []).map(ex => `
          <div class="space-y-1">
            <div class="flex items-center justify-between gap-2">
              <button type="button" data-open-article="${a.slug}" class="text-sm font-semibold text-orange-300 hover:underline">${escHtml(t(a.title))}</button>
              ${diffBadge(a.difficulty)}
            </div>
            ${renderTerminal(ex.code, ex.lang, t(ex.label), ex.output, ex.lang === 'bash')}
          </div>
        `).join('')).join('')}
      </section>`;
    }

    function renderProjects() {
      return `<section class="space-y-5">
        <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('projects'))}</h1>
        ${DB.projects.map(p => `<div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="text-lg font-bold text-white">${escHtml(t(p.title))}</h2>
            ${diffBadge(p.difficulty)}
          </div>
          <p class="text-sm text-slate-300">${escHtml(t(p.description))}</p>
          <div class="flex flex-wrap gap-1.5">${p.stack.map(s => `<span class="font-mono text-[11px] px-2 py-0.5 rounded bg-[#080A0D] border border-[#242C3D] text-cyan-300">${escHtml(s)}</span>`).join('')}</div>
          ${renderTerminal(p.code, 'rust', p.id + ' · src/main.rs', null, false)}
        </div>`).join('')}
      </section>`;
    }

    function renderExercises() {
      const list = DB.exercises.filter(ex => state.exDifficulty === 'ALL' || ex.difficulty === state.exDifficulty);
      const answeredCount = Object.keys(state.quizAnswers).length;
      const correctCount = DB.quiz.filter(q => state.quizAnswers[q.id] === q.answer).length;
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('exercises'))}</h1>
          <div class="flex gap-1.5 bg-[#101318] border border-[#1E2430] p-1 rounded-lg">
            <button type="button" data-ex-tab="exercises" class="px-3 py-1 rounded text-xs font-mono ${state.exTab==='exercises' ? 'bg-orange-500 text-black font-bold' : 'text-slate-400 hover:text-white'}">${escHtml(ui('tabExercises'))}</button>
            <button type="button" data-ex-tab="quiz" class="px-3 py-1 rounded text-xs font-mono ${state.exTab==='quiz' ? 'bg-orange-500 text-black font-bold' : 'text-slate-400 hover:text-white'}">${escHtml(ui('tabQuiz'))} (${correctCount}/${DB.quiz.length})</button>
          </div>
        </div>
        ${state.exTab === 'quiz' ? `
          <div class="flex items-center justify-between p-4 rounded-xl bg-[#12151C] border border-[#1E2430]">
            <div class="font-mono text-sm text-emerald-300">${escHtml(ui('quizScore'))}: <strong>${correctCount} / ${DB.quiz.length}</strong> (${answeredCount}/${DB.quiz.length}) · <span class="text-orange-300">${escHtml(ui('quizBest'))}: ${state.quizBest}/${DB.quiz.length}</span></div>
            <button type="button" id="quiz-reset-btn" class="px-3 py-1 rounded-lg bg-[#181D27] border border-[#2A3346] text-xs font-mono text-slate-300 hover:text-white">${escHtml(ui('quizReset'))}</button>
          </div>
          <div class="space-y-4">
            ${DB.quiz.map((q, qi) => {
              const picked = state.quizAnswers[q.id];
              const hasPicked = picked !== undefined;
              return `<div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-3">
                <div class="font-semibold text-sm text-white">${qi + 1}. ${escHtml(t(q.q))}</div>
                <div class="space-y-2">
                  ${q.options.map((opt, oi) => {
                    let cls = 'bg-[#0B0E14] border-[#1E2430] text-slate-300 hover:border-orange-500/50';
                    if (hasPicked) {
                      if (oi === q.answer) cls = 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200 font-medium';
                      else if (oi === picked) cls = 'bg-rose-500/15 border-rose-500/50 text-rose-200';
                    }
                    return `<button type="button" data-quiz-pick="${q.id}:${oi}" class="w-full text-start px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition ${cls}">${escHtml(t(opt))}</button>`;
                  }).join('')}
                </div>
                ${hasPicked ? `<div class="text-xs p-3 rounded-lg ${picked===q.answer ? 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-300' : 'bg-rose-500/10 border border-rose-500/25 text-rose-200'}">${escHtml(t(q.explain))}</div>` : ''}
              </div>`;
            }).join('')}
          </div>
        ` : `
          <div class="flex gap-1.5">
            ${['ALL','beginner','intermediate','advanced'].map(d => `<button type="button" data-ex-diff="${d}" class="px-2.5 py-1 rounded-lg text-xs font-mono border ${state.exDifficulty===d ? 'bg-orange-500 text-black border-orange-500 font-bold' : 'bg-[#12151C] border-[#1E2430] text-slate-400'}">${escHtml(d==='ALL'?ui('allLevels'):ui(d))}</button>`).join('')}
          </div>
          ${list.map(ex => {
            const open = !!state.revealedExercises[ex.id];
            return `<div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h2 class="text-base font-bold text-white">${escHtml(t(ex.title))}</h2>
                ${diffBadge(ex.difficulty)}
              </div>
              <p class="text-sm text-slate-300">${escHtml(t(ex.prompt))}</p>
              ${renderTerminal(ex.starterCode, 'rust', 'Starter', null, false)}
              <div class="flex flex-wrap items-center gap-2">
                <button type="button" data-toggle-sol="${ex.id}" class="px-3 py-1.5 rounded-lg bg-[#181D27] border border-orange-500/40 text-orange-300 text-xs font-mono">${open ? escHtml(ui('hideSolution')) : escHtml(ui('showSolution'))}</button>
                <button type="button" data-toggle-done-ex="${ex.id}" class="px-3 py-1.5 rounded-lg border text-xs font-mono ${state.doneExercises[ex.id] ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300' : 'bg-[#12151C] border-[#1E2430] text-slate-300 hover:border-emerald-500/40'}">${state.doneExercises[ex.id] ? escHtml(ui('completed')) : escHtml(ui('markDone'))}</button>
              </div>
              ${open ? `<div class="space-y-2 pt-2">
                ${renderTerminal(ex.solutionCode, 'rust', ui('solution'), ex.expectedOutput, false)}
                <p class="text-xs text-emerald-300/90 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg">${escHtml(t(ex.explanation))}</p>
              </div>` : ''}
            </div>`;
          }).join('')}
        `}
      </section>`;
    }

    function renderErrors() {
      const q = state.errQuery.trim().toLowerCase();
      const list = DB.errors.filter(e => !q || [e.code, e.category, ...Object.values(e.title), ...Object.values(e.explanation)].join(' ').toLowerCase().includes(q));
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('errors'))}</h1>
          <input id="err-search" type="search" value="${escHtml(state.errQuery)}" placeholder="E0382, E0502, borrow..." class="bg-[#101318] border border-[#1E2430] rounded-lg px-3 py-1.5 text-xs text-slate-100 w-56" />
        </div>
        ${list.map(e => `<div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2.5">
              <span class="font-mono text-sm font-bold px-2.5 py-0.5 rounded bg-rose-500/15 border border-rose-500/40 text-rose-300">${escHtml(e.code)}</span>
              <h2 class="text-base font-bold text-white">${escHtml(t(e.title))}</h2>
            </div>
            <a href="${escHtml(e.officialUrl)}" target="_blank" rel="noopener noreferrer" class="text-xs text-blue-400 hover:underline">↗ rustc --explain ${escHtml(e.code)}</a>
          </div>
          <p class="text-sm text-slate-300">${escHtml(t(e.explanation))}</p>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
            ${renderTerminal(e.brokenCode, 'rust', ui('brokenCode'), null, false)}
            ${renderTerminal(e.fixedCode, 'rust', ui('fixedCode'), null, false)}
          </div>
          ${renderTerminal(e.compilerOutput, 'error', ui('compilerError'), null, false)}
          <div class="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-lg p-3"><strong>${escHtml(ui('solution'))}:</strong> ${escHtml(t(e.fix))}</div>
        </div>`).join('')}
      </section>`;
    }

    function renderCheatSheets() {
      return `<section class="space-y-5">
        <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('cheatsheets'))}</h1>
        ${DB.cheatsheets.map(cs => `<div class="rounded-xl bg-[#12151C] border border-[#1E2430] overflow-hidden">
          <div class="px-4 py-3 bg-[#101318] border-b border-[#1E2430] font-semibold text-sm text-orange-300">${escHtml(t(cs.title))}</div>
          <div class="divide-y divide-[#1A202C]">
            ${cs.rows.map(r => `<div class="p-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <code class="text-xs text-cyan-300 bg-[#080A0D] border border-[#1E2430] px-2.5 py-1 rounded shrink-0">${escHtml(r.k)}</code>
              <span class="text-xs sm:text-sm text-slate-300">${escHtml(t(r.v))}</span>
            </div>`).join('')}
          </div>
        </div>`).join('')}
      </section>`;
    }

    function renderReference() {
      return `<section class="space-y-6">
        <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('reference'))}</h1>
        <div class="rounded-xl bg-[#12151C] border border-[#1E2430] overflow-x-auto">
          <table class="w-full text-start text-xs sm:text-sm">
            <thead class="bg-[#101318] border-b border-[#1E2430] font-mono text-slate-400">
              <tr><th class="p-3 text-start">Channel</th><th class="p-3 text-start">Cadence</th><th class="p-3 text-start">Usage</th></tr>
            </thead>
            <tbody class="divide-y divide-[#1A202C]">
              ${DB.reference.channels.map(c => `<tr><td class="p-3 font-mono font-bold text-orange-300">${escHtml(c.channel)}</td><td class="p-3 text-slate-300">${escHtml(t(c.cadence))}</td><td class="p-3 text-slate-300">${escHtml(t(c.use))}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="rounded-xl bg-[#12151C] border border-[#1E2430] overflow-x-auto">
          <table class="w-full text-start text-xs sm:text-sm">
            <thead class="bg-[#101318] border-b border-[#1E2430] font-mono text-slate-400">
              <tr><th class="p-3 text-start">Rust Edition</th><th class="p-3 text-start">Key Changes</th></tr>
            </thead>
            <tbody class="divide-y divide-[#1A202C]">
              ${DB.reference.editions.map(e => `<tr><td class="p-3 font-mono font-bold text-cyan-300">${escHtml(e.edition)}</td><td class="p-3 text-slate-300">${escHtml(t(e.highlights))}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${DB.reference.comparison ? `<div class="rounded-xl bg-[#12151C] border border-[#1E2430] overflow-x-auto">
          <table class="w-full text-start text-xs sm:text-sm">
            <thead class="bg-[#101318] border-b border-[#1E2430] font-mono text-slate-400">
              <tr><th class="p-3 text-start">Language</th><th class="p-3 text-start">Memory</th><th class="p-3 text-start">Safety</th><th class="p-3 text-start">Performance</th></tr>
            </thead>
            <tbody class="divide-y divide-[#1A202C]">
              ${DB.reference.comparison.map(row => `<tr><td class="p-3 font-mono font-bold ${row.lang==='Rust'?'text-orange-400':'text-slate-200'}">${escHtml(row.lang)}</td><td class="p-3 text-slate-300">${escHtml(t(row.memory))}</td><td class="p-3 text-slate-300">${escHtml(t(row.safety))}</td><td class="p-3 text-slate-300">${escHtml(t(row.speed))}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>` : ''}
        <div class="space-y-3">
          <div class="text-xs font-mono uppercase text-slate-400">${escHtml(ui('statsDiagrams'))} (${Object.keys(DB.diagrams).length})</div>
          <div class="grid grid-cols-1 gap-4">
            ${Object.values(DB.diagrams).map(d => `<figure class="p-4 rounded-xl bg-[#101318] border border-[#1E2430] space-y-2">
              <div class="text-xs font-mono text-cyan-300 font-semibold">${escHtml(t(d.title))}</div>
              <div class="overflow-x-auto">${d.svg}</div>
              <figcaption class="text-xs text-slate-400">${escHtml(t(d.caption))}</figcaption>
            </figure>`).join('')}
          </div>
        </div>
        <div class="p-5 rounded-xl bg-[#12151C] border border-[#1E2430] space-y-2">
          <div class="text-xs font-mono uppercase text-slate-400 mb-2">${escHtml(ui('officialRefs'))}</div>
          ${DB.reference.officialLinks.map(l => `<a href="${escHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="block text-sm text-blue-400 hover:underline">↗ ${escHtml(l.name)}</a>`).join('')}
        </div>
      </section>`;
    }

    function renderGlossary() {
      const q = state.glossaryQuery.trim().toLowerCase();
      const list = DB.glossary.filter(g => !q || [g.term, g.category, ...Object.values(g.loc), ...Object.values(g.def)].join(' ').toLowerCase().includes(q));
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('glossary'))}</h1>
          <input id="gloss-search" type="search" value="${escHtml(state.glossaryQuery)}" placeholder="Ownership, MIR, Trait..." class="bg-[#101318] border border-[#1E2430] rounded-lg px-3 py-1.5 text-xs text-slate-100 w-56" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${list.map(g => `<div class="p-4 rounded-xl bg-[#12151C] border border-[#1E2430]">
            <div class="flex items-center justify-between mb-1">
              <span class="font-semibold text-sm text-white">${escHtml(t(g.loc))}</span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-[#080A0D] text-cyan-300">${escHtml(g.category)}</span>
            </div>
            <p class="text-xs text-slate-400 leading-relaxed">${escHtml(t(g.def))}</p>
          </div>`).join('')}
        </div>
      </section>`;
    }

    function renderRoadmap() {
      const doneCount = DB.roadmap.filter(s => state.roadmapDone[s.id]).length;
      const pct = Math.round((doneCount / DB.roadmap.length) * 100);
      return `<section class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 class="text-2xl font-bold text-white">${escHtml(navLabel('roadmap'))}</h1>
          <span class="font-mono text-xs text-emerald-300">${escHtml(ui('roadmapProgress'))}: ${doneCount}/${DB.roadmap.length} (${pct}%)</span>
        </div>
        <div class="w-full h-2 rounded-full bg-[#12151C] border border-[#1E2430] overflow-hidden">
          <div class="h-full bg-gradient-to-r from-orange-500 to-emerald-400 transition-all" style="width:${pct}%"></div>
        </div>
        <div class="space-y-3">
          ${DB.roadmap.map(st => {
            const checked = !!state.roadmapDone[st.id];
            return `<div class="p-4 rounded-xl bg-[#12151C] border ${checked ? 'border-emerald-500/40' : 'border-[#1E2430]'} space-y-2.5">
              <div class="flex items-start gap-3">
                <input type="checkbox" data-rm-toggle="${st.id}" ${checked ? 'checked' : ''} class="mt-1 accent-orange-500 w-4 h-4 cursor-pointer" />
                <div class="flex-1">
                  <div class="font-semibold text-sm text-white">${escHtml(t(st.title))}</div>
                  <p class="text-xs text-slate-400 mt-0.5">${escHtml(t(st.desc))}</p>
                  <div class="flex flex-wrap gap-1.5 mt-2.5">
                    ${st.articles.map(slug => {
                      const a = DB.articles.find(x => x.slug === slug);
                      return a ? `<button type="button" data-open-article="${a.slug}" class="text-[11px] font-mono px-2 py-0.5 rounded bg-[#080A0D] border border-[#242C3D] text-orange-300 hover:border-orange-500">${escHtml(t(a.title).slice(0, 32))}</button>` : '';
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>`;
    }


    const RUNNER_TEMPLATES = {
      hello: 'fn main() {\n    println!("Salam, Rust!");\n}\n',
      ownership: 'fn main() {\n    let s1 = String::from("nibras");\n    let s2 = s1.clone();\n    println!("{s1} -> {s2}");\n}\n',
      struct: 'struct Point { x: i32, y: i32 }\n\nimpl Point {\n    fn sum(&self) -> i32 { self.x + self.y }\n}\n\nfn main() {\n    let p = Point { x: 3, y: 4 };\n    println!("sum={}", p.sum());\n}\n',
      iterator: 'fn main() {\n    let nums = [1, 2, 3, 4, 5];\n    let total: i32 = nums.iter().filter(|n| *n % 2 == 1).sum();\n    println!("odd sum = {total}");\n}\n',
      result: 'fn parse_port(raw: &str) -> Result<u16, String> {\n    raw.parse::<u16>().map_err(|e| e.to_string())\n}\n\nfn main() {\n    println!("{:?}", parse_port("8080"));\n    println!("{:?}", parse_port("nope"));\n}\n'
    };

    function prepareRustSource(code) {
      const src = String(code || '').replace(/\r\n/g, '\n');
      if (/\bfn\s+main\s*\(/.test(src)) return src;
      const itemLine = /^\s*(pub\s+)?(async\s+)?(fn|struct|enum|impl|trait|mod|use|const|static|type|extern)\b/m;
      if (itemLine.test(src)) return src.trimEnd() + '\n\nfn main() {}\n';
      const indented = src.split('\n').map(line => line.length ? '    ' + line : line).join('\n');
      return 'fn main() {\n' + indented + '\n}\n';
    }

    function runnerPanelHtml(code) {
      const prepared = prepareRustSource(code);
      return '<div class="rust-runner" data-original="' + encodeURIComponent(prepared) + '">' +
        '<div class="rust-runner-bar">' +
          '<strong>' + escHtml(ui('runnerTitle')) + '</strong>' +
          '<label class="rust-runner-edition">' + escHtml(ui('runnerEdition')) +
            '<select data-runner-edition><option value="2021">2021</option><option value="2024">2024</option></select>' +
          '</label>' +
          '<button type="button" data-runner-run>▶ ' + escHtml(ui('runnerRun')) + '</button>' +
          '<button type="button" data-runner-reset>' + escHtml(ui('runnerReset')) + '</button>' +
          '<button type="button" data-runner-copy>' + escHtml(ui('runnerCopy')) + '</button>' +
        '</div>' +
        '<textarea class="rust-runner-code" spellcheck="false" dir="ltr">' + escHtml(prepared) + '</textarea>' +
        '<div class="rust-runner-status" hidden></div>' +
        '<div class="rust-runner-out" dir="ltr">' +
          '<div class="rust-runner-out-label">' + escHtml(ui('runnerOutput')) + '</div>' +
          '<pre class="rust-runner-stdout"></pre>' +
          '<pre class="rust-runner-stderr"></pre>' +
        '</div>' +
      '</div>';
    }

    function renderPlayground() {
      const chips = [
        ['hello', 'tplHello'],
        ['ownership', 'tplOwnership'],
        ['struct', 'tplStruct'],
        ['iterator', 'tplIterator'],
        ['result', 'tplResult']
      ].map(function (pair) {
        return '<button type="button" class="rust-tpl" data-runner-template="' + pair[0] + '">' + escHtml(ui(pair[1])) + '</button>';
      }).join('');
      return '<section class="space-y-4">' +
        '<h1 class="text-2xl font-bold text-white">' + escHtml(ui('runnerTitle')) + '</h1>' +
        '<p class="text-sm text-slate-400">' + escHtml(ui('runnerLead')) + '</p>' +
        '<div class="rust-tpl-row"><span>' + escHtml(ui('runnerTemplates')) + '</span>' + chips + '</div>' +
        runnerPanelHtml(RUNNER_TEMPLATES.hello) +
      '</section>';
    }

    function okStderr(stderr, success) {
      if (!success) return stderr;
      return String(stderr || '').split('\n').filter(function (line) {
        return !/^\s*(Compiling|Finished|Running)\b/.test(line);
      }).join('\n').trim();
    }

    function setRunnerStatus(panel, kind, text) {
      const el = panel.querySelector('.rust-runner-status');
      if (!el) return;
      el.hidden = false;
      el.className = 'rust-runner-status is-' + kind;
      el.textContent = text;
    }

    async function executeRunner(panel) {
      const ta = panel.querySelector('.rust-runner-code');
      const editionEl = panel.querySelector('[data-runner-edition]');
      const edition = editionEl ? editionEl.value : '2021';
      const stdoutEl = panel.querySelector('.rust-runner-stdout');
      const stderrEl = panel.querySelector('.rust-runner-stderr');
      const code = prepareRustSource(ta.value);
      if (ta.value !== code && !/\bfn\s+main\s*\(/.test(ta.value)) ta.value = code;
      setRunnerStatus(panel, 'loading', ui('runnerCompiling'));
      stdoutEl.textContent = '';
      stderrEl.textContent = '';
      const runBtn = panel.querySelector('[data-runner-run]');
      if (runBtn) runBtn.disabled = true;
      try {
        const res = await fetch('https://play.rust-lang.org/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            channel: 'stable',
            mode: 'debug',
            edition: edition,
            crateType: 'bin',
            tests: false,
            code: code,
            backtrace: false
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const stdout = data.stdout || '';
        const stderr = data.stderr || '';
        stdoutEl.textContent = stdout || (data.success ? ui('runnerEmpty') : '');
        const cleaned = okStderr(stderr, !!data.success);
        stderrEl.textContent = cleaned;
        const ok = !!data.success;
        setRunnerStatus(panel, ok ? 'ok' : 'err', (ok ? ui('runnerSuccess') : ui('runnerError')) + (data.exitDetail ? ' · ' + data.exitDetail : ''));
      } catch (err) {
        setRunnerStatus(panel, 'err', ui('runnerNetwork'));
        stderrEl.textContent = String(err && err.message ? err.message : err);
      } finally {
        if (runBtn) runBtn.disabled = false;
      }
    }

    function openInlineRunner(btn) {
      const code = decodeURIComponent(btn.getAttribute('data-run-rust') || '');
      const scene = btn.closest('.term-scene');
      if (!scene) return;
      let panel = scene.nextElementSibling;
      if (!panel || !panel.classList.contains('rust-runner')) {
        scene.insertAdjacentHTML('afterend', runnerPanelHtml(code));
        panel = scene.nextElementSibling;
      } else {
        const prepared = prepareRustSource(code);
        panel.querySelector('.rust-runner-code').value = prepared;
        panel.setAttribute('data-original', encodeURIComponent(prepared));
      }
      panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      executeRunner(panel);
    }

    function renderMain() {
      applyLocaleMeta();
      renderLangSwitcher();
      renderSidebar();
      const main = document.getElementById('main-view');
      if (state.section === 'home') main.innerHTML = renderHome();
      else if (state.section === 'learn') main.innerHTML = renderLearn();
      else if (state.section === 'docs') main.innerHTML = state.articleSlug ? renderArticleReader(state.articleSlug) : renderDocsList();
      else if (state.section === 'commands') main.innerHTML = renderCommands();
      else if (state.section === 'examples') main.innerHTML = renderExamples();
      else if (state.section === 'projects') main.innerHTML = renderProjects();
      else if (state.section === 'exercises') main.innerHTML = renderExercises();
      else if (state.section === 'errors') main.innerHTML = renderErrors();
      else if (state.section === 'cheatsheets') main.innerHTML = renderCheatSheets();
      else if (state.section === 'reference') main.innerHTML = renderReference();
      else if (state.section === 'glossary') main.innerHTML = renderGlossary();
      else if (state.section === 'roadmap') main.innerHTML = renderRoadmap();
      else if (state.section === 'playground') main.innerHTML = renderPlayground();

      bindDynamicInputs();
      updateReadingProgress();
      try {
        const sub = state.section === 'docs' && state.articleSlug ? '/' + state.articleSlug : (state.section === 'commands' && state.selectedCmdId ? '/' + state.selectedCmdId : '');
        const nextHash = '#/' + state.lang + '/' + state.section + sub;
        if (window.location.hash !== nextHash) history.replaceState(null, '', nextHash);
      } catch (e) {}
    }

    function applyHashRoute() {
      const h = (window.location.hash || '').replace(/^#\/?/, '');
      if (!h) return;
      const parts = h.split('/');
      if (parts[0] && DB.i18n.languages[parts[0]]) state.lang = parts[0];
      if (parts[1] && NAV_KEYS.includes(parts[1])) state.section = parts[1];
      if (state.section === 'docs' && parts[2]) state.articleSlug = parts[2];
      if (state.section === 'commands' && parts[2]) state.selectedCmdId = parts[2];
    }
    window.addEventListener('hashchange', () => { applyHashRoute(); renderMain(); });
    applyHashRoute();

    function bindDynamicInputs() {
      const catSel = document.getElementById('doc-cat-filter');
      if (catSel) catSel.addEventListener('change', e => { state.docCategory = e.target.value; renderMain(); });
      const diffSel = document.getElementById('doc-diff-filter');
      if (diffSel) diffSel.addEventListener('change', e => { state.docDifficulty = e.target.value; renderMain(); });
      const bmBtn = document.getElementById('toggle-bm-only');
      if (bmBtn) bmBtn.addEventListener('click', () => { state.bookmarksOnly = !state.bookmarksOnly; renderMain(); });
      const cmdSearch = document.getElementById('cmd-search');
      if (cmdSearch) cmdSearch.addEventListener('input', e => { state.cmdQuery = e.target.value; renderMain(); document.getElementById('cmd-search')?.focus(); });
      const errSearch = document.getElementById('err-search');
      if (errSearch) errSearch.addEventListener('input', e => { state.errQuery = e.target.value; renderMain(); document.getElementById('err-search')?.focus(); });
      const glossSearch = document.getElementById('gloss-search');
      if (glossSearch) glossSearch.addEventListener('input', e => { state.glossaryQuery = e.target.value; renderMain(); document.getElementById('gloss-search')?.focus(); });
    }

    // Global 5-language search dropdown
    const searchInput = document.getElementById('global-search');
    const searchDrop = document.getElementById('search-dropdown');
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) { searchDrop.classList.add('hidden'); return; }
      const hits = [];
      DB.articles.forEach(a => {
        const hay = [a.slug, ...Object.values(a.title), ...Object.values(a.description)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'DOC', label: t(a.title), action: 'data-open-article="' + a.slug + '"' });
      });
      DB.commands.forEach(c => {
        const hay = [c.command, c.syntax, ...Object.values(c.summary)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'CMD', label: c.command + ' — ' + t(c.summary), action: 'data-open-cmd="' + c.id + '"' });
      });
      DB.errors.forEach(e => {
        const hay = [e.code, ...Object.values(e.title)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'ERR', label: e.code + ' — ' + t(e.title), action: 'data-open-err="' + e.code + '"' });
      });
      DB.glossary.forEach(g => {
        const hay = [g.term, ...Object.values(g.loc), ...Object.values(g.def)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'TERM', label: t(g.loc), action: 'data-nav="glossary"' });
      });
      DB.cheatsheets.forEach(cs => {
        const hay = [...Object.values(cs.title), ...cs.rows.map(r => r.k + ' ' + Object.values(r.v).join(' '))].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'SHEET', label: t(cs.title), action: 'data-nav="cheatsheets"' });
      });
      DB.exercises.forEach(ex => {
        const hay = [ex.id, ...Object.values(ex.title), ...Object.values(ex.prompt)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'EX', label: t(ex.title), action: 'data-nav="exercises"' });
      });
      DB.projects.forEach(pr => {
        const hay = [pr.id, ...pr.stack, ...Object.values(pr.title), ...Object.values(pr.description)].join(' ').toLowerCase();
        if (hay.includes(q)) hits.push({ kind: 'PROJ', label: t(pr.title), action: 'data-nav="projects"' });
      });
      searchDrop.innerHTML = hits.slice(0, 10).map(h =>
        `<button type="button" ${h.action} class="w-full text-start px-3 py-2 text-xs hover:bg-[#1A202D] flex items-center gap-2 border-b border-[#181D27] last:border-0">
          <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-orange-500/15 text-orange-300 shrink-0">${h.kind}</span>
          <span class="truncate text-slate-200">${escHtml(h.label)}</span>
        </button>`
      ).join('') || `<div class="p-3 text-xs text-slate-500">${escHtml(ui('noResults'))}</div>`;
      searchDrop.classList.remove('hidden');
    });

    // Global delegated click handler
    document.addEventListener('click', e => {
      if (!e.target.closest('#global-search') && !e.target.closest('#search-dropdown')) {
        searchDrop.classList.add('hidden');
      }
      const langToggle = e.target.closest('#rust-lang-toggle');
      if (langToggle) {
        setLangMenu(!langMenuOpen);
        return;
      }
      const langBtn = e.target.closest('[data-set-lang]');
      if (langBtn) {
        state.lang = langBtn.getAttribute('data-set-lang');
        langMenuOpen = false;
        savePrefs();
        renderMain();
        return;
      }
      if (!e.target.closest('#lang-switcher')) setLangMenu(false);
      if (e.target.closest('#rust-search-btn')) {
        openRustSearch();
        return;
      }
      if (e.target.closest('#rust-search-close') || e.target.id === 'rust-search-panel') {
        closeRustSearch();
        return;
      }
      const navBtn = e.target.closest('[data-nav]');
      if (navBtn) {
        state.section = navBtn.getAttribute('data-nav');
        if (state.section === 'docs') state.articleSlug = null;
        document.getElementById('mobile-drawer').classList.add('hidden');
        searchDrop.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMain();
        return;
      }
      const catBtn = e.target.closest('[data-jump-cat]');
      if (catBtn) {
        state.section = 'docs';
        state.articleSlug = null;
        state.docCategory = catBtn.getAttribute('data-jump-cat');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMain();
        return;
      }
      const artBtn = e.target.closest('[data-open-article]');
      if (artBtn) {
        state.section = 'docs';
        state.articleSlug = artBtn.getAttribute('data-open-article');
        searchDrop.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMain();
        return;
      }
      const openCmdBtn = e.target.closest('[data-open-cmd]');
      if (openCmdBtn) {
        state.section = 'commands';
        state.cmdCategory = 'all';
        state.cmdQuery = '';
        state.selectedCmdId = openCmdBtn.getAttribute('data-open-cmd');
        searchDrop.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMain();
        return;
      }
      const openErrBtn = e.target.closest('[data-open-err]');
      if (openErrBtn) {
        state.section = 'errors';
        state.errQuery = openErrBtn.getAttribute('data-open-err');
        searchDrop.classList.add('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderMain();
        return;
      }
      const cmdCatBtn = e.target.closest('[data-cmd-cat]');
      if (cmdCatBtn) { state.cmdCategory = cmdCatBtn.getAttribute('data-cmd-cat'); renderMain(); return; }
      const selCmdBtn = e.target.closest('[data-select-cmd]');
      if (selCmdBtn) { state.selectedCmdId = selCmdBtn.getAttribute('data-select-cmd'); renderMain(); return; }
      const exTabBtn = e.target.closest('[data-ex-tab]');
      if (exTabBtn) { state.exTab = exTabBtn.getAttribute('data-ex-tab'); renderMain(); return; }
      const qPick = e.target.closest('[data-quiz-pick]');
      if (qPick) {
        const [qid, oi] = qPick.getAttribute('data-quiz-pick').split(':');
        state.quizAnswers[qid] = Number(oi);
        const score = DB.quiz.filter(q => state.quizAnswers[q.id] === q.answer).length;
        if (score > state.quizBest) { state.quizBest = score; savePrefs(); }
        renderMain();
        return;
      }
      const doneArtBtn = e.target.closest('[data-toggle-done-art]');
      if (doneArtBtn) {
        const s = doneArtBtn.getAttribute('data-toggle-done-art');
        state.doneArticles[s] = !state.doneArticles[s];
        savePrefs();
        renderMain();
        return;
      }
      const doneExBtn = e.target.closest('[data-toggle-done-ex]');
      if (doneExBtn) {
        const id = doneExBtn.getAttribute('data-toggle-done-ex');
        state.doneExercises[id] = !state.doneExercises[id];
        savePrefs();
        renderMain();
        return;
      }
      if (e.target.closest('#toggle-theme-btn')) {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        savePrefs();
        applyTheme();
        return;
      }
      if (e.target.closest('#quiz-reset-btn')) { state.quizAnswers = {}; renderMain(); return; }
      const exDiffBtn = e.target.closest('[data-ex-diff]');
      if (exDiffBtn) { state.exDifficulty = exDiffBtn.getAttribute('data-ex-diff'); renderMain(); return; }
      const solBtn = e.target.closest('[data-toggle-sol]');
      if (solBtn) { const id = solBtn.getAttribute('data-toggle-sol'); state.revealedExercises[id] = !state.revealedExercises[id]; renderMain(); return; }
      const bmToggle = e.target.closest('[data-toggle-bm]');
      if (bmToggle) { const s = bmToggle.getAttribute('data-toggle-bm'); state.bookmarks[s] = !state.bookmarks[s]; savePrefs(); renderMain(); return; }
      const runBtn = e.target.closest('[data-run-rust]');
      if (runBtn) { openInlineRunner(runBtn); return; }
      const runnerRun = e.target.closest('[data-runner-run]');
      if (runnerRun) { const panel = runnerRun.closest('.rust-runner'); if (panel) executeRunner(panel); return; }
      const runnerReset = e.target.closest('[data-runner-reset]');
      if (runnerReset) {
        const panel = runnerReset.closest('.rust-runner');
        if (panel) {
          panel.querySelector('.rust-runner-code').value = decodeURIComponent(panel.getAttribute('data-original') || '');
          panel.querySelector('.rust-runner-stdout').textContent = '';
          panel.querySelector('.rust-runner-stderr').textContent = '';
          const st = panel.querySelector('.rust-runner-status');
          if (st) st.hidden = true;
        }
        return;
      }
      const runnerCopy = e.target.closest('[data-runner-copy]');
      if (runnerCopy) {
        const panel = runnerCopy.closest('.rust-runner');
        if (panel) copyText(panel.querySelector('.rust-runner-code').value);
        return;
      }
      const tplBtn = e.target.closest('[data-runner-template]');
      if (tplBtn) {
        const panel = document.querySelector('#main-view .rust-runner');
        const id = tplBtn.getAttribute('data-runner-template');
        if (panel && RUNNER_TEMPLATES[id]) {
          const prepared = prepareRustSource(RUNNER_TEMPLATES[id]);
          panel.querySelector('.rust-runner-code').value = prepared;
          panel.setAttribute('data-original', encodeURIComponent(prepared));
          executeRunner(panel);
        }
        return;
      }
      const copyBtn = e.target.closest('.copy-btn');
      if (copyBtn) { copyText(decodeURIComponent(copyBtn.getAttribute('data-copy-text'))); return; }
      const expBtn = e.target.closest('.expand-btn');
      if (expBtn) {
        const target = document.getElementById(expBtn.getAttribute('data-expand-target'));
        if (target) {
          const isCol = target.classList.toggle('collapsed');
          expBtn.textContent = isCol ? ui('expand') : ui('collapse');
        }
        return;
      }
    });

    document.addEventListener('change', e => {
      const rm = e.target.closest('[data-rm-toggle]');
      if (rm) {
        state.roadmapDone[rm.getAttribute('data-rm-toggle')] = rm.checked;
        savePrefs();
        renderMain();
      }
    });

    // Brand mark links to the localized nibrascode.com home page.
    document.getElementById('mobile-menu-btn').addEventListener('click', () => document.getElementById('mobile-drawer').classList.remove('hidden'));
    document.getElementById('mobile-close-btn').addEventListener('click', () => document.getElementById('mobile-drawer').classList.add('hidden'));
    document.getElementById('mobile-backdrop').addEventListener('click', () => document.getElementById('mobile-drawer').classList.add('hidden'));

    function updateReadingProgress() {
      const bar = document.getElementById('reading-progress');
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = docH > 0 ? Math.min(100, Math.round((window.scrollY / docH) * 100)) + '%' : '0%';
    }
    window.addEventListener('scroll', updateReadingProgress, { passive: true });

    function applyTerm3dMode() {
      document.body.classList.toggle('flat-term', !state.term3d);
      const btn = document.getElementById('toggle-3d-btn');
      if (btn) {
        btn.textContent = state.term3d ? '3D ON' : '3D OFF';
        btn.className = state.term3d
          ? 'px-2 py-1 text-[11px] font-mono font-semibold rounded-lg border transition bg-orange-500/20 text-orange-300 border-orange-500/50 hover:bg-orange-500/30 shrink-0'
          : 'px-2 py-1 text-[11px] font-mono font-semibold rounded-lg border transition bg-[#101318] text-slate-400 border-[#1E2430] hover:text-slate-200 shrink-0';
      }
    }
    const toggle3dBtn = document.getElementById('toggle-3d-btn');
    if (toggle3dBtn) {
      toggle3dBtn.addEventListener('click', () => {
        state.term3d = !state.term3d;
        savePrefs();
        applyTerm3dMode();
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Tab' && e.target && e.target.classList && e.target.classList.contains('rust-runner-code')) {
        e.preventDefault();
        const ta = e.target;
        const start = ta.selectionStart;
        const end = ta.selectionEnd;
        ta.value = ta.value.slice(0, start) + '    ' + ta.value.slice(end);
        ta.selectionStart = ta.selectionEnd = start + 4;
        return;
      }
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA')) {
        e.preventDefault();
        openRustSearch();
      } else if (e.key === 'Escape') {
        searchDrop.classList.add('hidden');
        document.getElementById('mobile-drawer').classList.add('hidden');
        setLangMenu(false);
        closeRustSearch();
      }
    });
    applyTerm3dMode();

    // Interactive 3D perspective tilt & dynamic glass specular highlight on pointer move
    let active3dBox = null;
    document.addEventListener('mousemove', e => {
      if (!state.term3d) return;
      const box = e.target.closest('.term-box');
      if (active3dBox && active3dBox !== box) {
        active3dBox.style.removeProperty('--rx');
        active3dBox.style.removeProperty('--ry');
        active3dBox.style.removeProperty('--mx');
        active3dBox.style.removeProperty('--my');
        active3dBox = null;
      }
      if (!box) return;
      active3dBox = box;
      const rect = box.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      const rx = ((0.5 - py) * 9).toFixed(2) + 'deg';
      const ry = ((px - 0.5) * 11).toFixed(2) + 'deg';
      box.style.setProperty('--rx', rx);
      box.style.setProperty('--ry', ry);
      box.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      box.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      if (active3dBox) {
        active3dBox.style.removeProperty('--rx');
        active3dBox.style.removeProperty('--ry');
        active3dBox.style.removeProperty('--mx');
        active3dBox.style.removeProperty('--my');
        active3dBox = null;
      }
    });

    renderMain();
})();
