/* ============================================================
   Showup site — shared script.
   Builds the nav, mobile menu, use-case banners, closing CTA and
   footer, applies EN/KO copy, and runs the feature clips.
   A page adds its own copy in window.PAGE_T = { en: {...}, ko: {...} }
   and says which page it is with <body data-page="home|gyms|...">.
   A page in a subfolder says how to reach the site root: data-root="../".
   A page that has one file per language (help.html / help-ko.html) says so
   with data-twin="help": its language comes from the file, and picking the
   other language opens the other file.
   ============================================================ */
(function () {
    'use strict';

    var APP_STORE = 'https://apps.apple.com/app/showup-it-counts/id6761016399';
    var PLAY_STORE = 'https://play.google.com/store/apps/details?id=com.showup.showupAndroid';
    // One Instagram account per language: EN → @showup.global, KO → @showup.kr.
    // Links marked data-instagram follow the page's language.
    var INSTAGRAM = {
        en: 'https://www.instagram.com/showup.global/',
        ko: 'https://www.instagram.com/showup.kr/'
    };

    /* The four use cases; each has its own page */
    // Owner 12-09: a white frame around a panel in the card's own tint, a white strip under it
    // with the button (after their reference); no screenshot.
    var USES = [
        { id: 'gyms', hue: 212 },
        { id: 'programs', hue: 268 },
        { id: 'crews', hue: 152 },
        { id: 'myself', hue: 28 }
    ];

    var T = {
        en: {
            'nav.features': 'Features', 'nav.uses': 'Use cases', 'nav.pricing': 'Pricing', 'nav.help': 'Help', 'nav.faq': 'FAQ',
            'nav.getapp': 'Get the app', 'nav.menu': 'Menu', 'nav.langAria': 'Change language',
            'pop.title': 'Get Showup', 'pop.sub': 'Free to start, on iPhone and Android.',

            'use.more': 'Learn more',
            'use.gyms.name': 'Gyms / Boxes',
            'use.gyms.pitch': 'From the daily WOD to class booking and memberships — one app for owners, coaches and members.',
            'use.programs.name': 'Programs / Coaches',
            'use.programs.pitch': 'Schedule your program ahead, prescribe by % of PR, and coach every squad from one place.',
            'use.crews.name': 'Crew / Club',
            'use.crews.pitch': 'Swap the group chat for a training space: post the session, invite with a QR code, celebrate PRs together.',
            'use.myself.name': 'Myself',
            'use.myself.pitch': 'Your own training log. Log every workout and watch your PRs climb — free, no card needed.',
            'also.title': 'Also made for',

            'cta.title': 'Show up. It counts.', 'cta.sub': 'Free to start, on iPhone and Android.',

            'footer.desc': 'Share your grind. Keep showing up.', 'footer.instagram': 'Showup on Instagram',
            'footer.pricing': 'Pricing', 'footer.help': 'Help Center', 'footer.contact': 'Contact',
            'footer.privacy': 'Privacy Policy', 'footer.terms': 'Terms of Service',
            'footer.copyright': '© 2026 Showup',
        },
        ko: {
            'nav.features': '기능', 'nav.uses': '활용', 'nav.pricing': '요금제', 'nav.help': '고객 센터', 'nav.faq': '자주 묻는 질문',
            'nav.getapp': '앱 다운로드', 'nav.menu': '메뉴', 'nav.langAria': '언어 변경',
            'pop.title': 'Showup 받기', 'pop.sub': '지금 바로 무료로 시작하세요.',

            'use.more': '자세히 보기',
            'use.gyms.name': '체육관 / 박스',
            'use.gyms.pitch': 'WOD 공지부터 수업 예약, 멤버십까지. 운영자, 코치, 회원이 함께 쓰는 한 앱.',
            'use.programs.name': '프로그램 / 코치',
            'use.programs.pitch': '프로그램을 미리 예약해 공개하고, PR 대비 %로 처방하고, 여러 스페이스를 한곳에서 코칭하세요.',
            'use.crews.name': '크루 / 클럽',
            'use.crews.pitch': '단톡방 대신, 우리 크루의 운동 공간. 세션을 올리고, QR로 초대하고, PR을 함께 축하해요.',
            'use.myself.name': '나 혼자',
            'use.myself.pitch': '나만의 운동 일지. 운동을 기록하고 PR이 오르는 걸 지켜봐요. 무료, 카드 등록 없이.',
            'also.title': '이런 분들도 써요',

            'cta.title': '오늘의 운동이 쌓이는 곳.', 'cta.sub': '지금 바로 무료로 시작하세요.',

            'footer.desc': '성취를 나누고, 꾸준히 쇼업하세요.', 'footer.instagram': 'Showup 인스타그램',
            'footer.pricing': '요금제', 'footer.help': '고객 센터', 'footer.contact': '문의',
            'footer.privacy': '개인정보처리방침', 'footer.terms': '이용약관',
            'footer.copyright': '© 2026 Showup',
        }
    };
    var P = window.PAGE_T || {};
    ['en', 'ko'].forEach(function (l) { var src = P[l] || {}; for (var k in src) T[l][k] = src[k]; });

    var root = document.documentElement;
    var page = document.body.getAttribute('data-page') || 'home';
    var ROOT = document.body.getAttribute('data-root') || '';
    var TWIN = document.body.getAttribute('data-twin');
    var isHome = page === 'home';
    var home = isHome ? '' : ROOT + 'index.html';

    function lang() { return root.lang === 'ko' ? 'ko' : 'en'; }
    function t(key) { var l = T[lang()]; return (key in l) ? l[key] : (T.en[key] || ''); }
    function $(sel, el) { return (el || document).querySelector(sel); }
    function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

    /* ---------- Icons ---------- */
    var ICON = {
        apple: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>',
        play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.22 0.345C0.947 0.639 0.787 1.089 0.787 1.674V22.326c0 0.585 0.16 1.035 0.433 1.329l0.07 0.068L13.068 12V11.862L1.29 0.277 1.22 0.345z" fill="#4285F4"/><path d="M17 16.003l-3.932-3.934V11.931L17 7.997l0.088 0.05 4.66 2.647c1.33 0.756 1.33 1.993 0 2.749L17.088 16.09 17 16.003z" fill="#FFBC00"/><path d="M17.088 16.09L13.068 12 1.22 23.655c0.439 0.465 1.162 0.522 1.982 0.058L17.088 16.09z" fill="#EA4335"/><path d="M17.088 7.91L3.202 0.287C2.382-0.177 1.659-0.12 1.22 0.345L13.068 12l4.02-4.09z" fill="#34A853"/></svg>',
        arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
        chevDown: '<svg viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>',
        insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none"/></svg>',
        prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
        next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
        pause: '<svg class="icon-pause" viewBox="0 0 24 24" fill="currentColor"><rect x="6.5" y="5" width="3.6" height="14" rx="1.2"/><rect x="13.9" y="5" width="3.6" height="14" rx="1.2"/></svg>',
        resume: '<svg class="icon-play" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>'
    };
    var STORES = '<a class="store-btn" href="' + APP_STORE + '" target="_blank" rel="noopener">' + ICON.apple + '<span>App Store</span></a>' +
                 '<a class="store-btn" href="' + PLAY_STORE + '" target="_blank" rel="noopener">' + ICON.play + '<span>Google Play</span></a>';

    /* ---------- Chrome: nav, mobile menu, CTA, footer ---------- */
    var navEl = $('#nav');
    var usesCurrent = USES.some(function (u) { return u.id === page; }) ? ' aria-current="page"' : '';
    navEl.innerHTML =
        '<div class="nav-inner">' +
            '<a href="' + ROOT + 'index.html" class="nav-logo" aria-label="Showup"><img src="' + ROOT + 'assets/images/logo-light.svg" alt="Showup"></a>' +
            '<nav class="nav-links" aria-label="Primary">' +
                '<a href="' + home + '#features" data-i18n="nav.features"></a>' +
                '<a href="' + home + '#use-cases" data-i18n="nav.uses"' + usesCurrent + '></a>' +
                '<a data-page-link="pricing" data-i18n="nav.pricing"></a>' +
                '<a data-page-link="help" data-i18n="nav.help"></a>' +
            '</nav>' +
            '<div class="getapp-wrap">' +
                '<button class="btn-getapp" id="getAppBtn" aria-haspopup="dialog" aria-expanded="false" data-i18n="nav.getapp"></button>' +
                '<div class="getapp-pop" id="getAppPop" role="dialog" aria-labelledby="getAppTitle">' +
                    '<p class="pop-title" id="getAppTitle" data-i18n="pop.title"></p>' +
                    '<p class="pop-sub" data-i18n="pop.sub"></p>' +
                    '<div class="store-row">' + STORES + '</div>' +
                '</div>' +
            '</div>' +
            '<div class="lang">' +
                '<button class="icon-btn lang-btn" id="langBtn" aria-haspopup="menu" aria-expanded="false" data-i18n-aria="nav.langAria"><span id="langLabel"></span>' + ICON.chevDown + '</button>' +
                '<div class="menu-pop" id="langPop" role="menu">' +
                    '<button role="menuitem" data-set-lang="en">English</button>' +
                    '<button role="menuitem" data-set-lang="ko">한국어</button>' +
                '</div>' +
            '</div>' +
            '<button class="icon-btn hamburger" id="menuBtn" aria-controls="mmenu" aria-expanded="false" data-i18n-aria="nav.menu">' +
                '<span class="hamburger-lines"><span></span><span></span><span></span></span>' +
            '</button>' +
        '</div>';

    var mmenu = document.createElement('div');
    mmenu.className = 'mmenu';
    mmenu.id = 'mmenu';
    mmenu.innerHTML =
        '<a class="mlink" href="' + home + '#features" data-close-menu data-i18n="nav.features"></a>' +
        '<a class="mlink" href="' + home + '#use-cases" data-close-menu data-i18n="nav.uses"></a>' +
        '<a class="mlink" href="' + home + '#faq" data-close-menu data-i18n="nav.faq"></a>' +
        '<a class="mlink" data-page-link="pricing" data-i18n="nav.pricing"></a>' +
        '<a class="mlink" data-page-link="help" data-i18n="nav.help"></a>' +
        '<div class="mmenu-row"><div class="seg" role="group" data-i18n-aria="nav.langAria">' +
            '<button data-set-lang="en">EN</button><button data-set-lang="ko">한국어</button>' +
        '</div></div>' +
        '<div class="store-row">' + STORES + '</div>';
    navEl.insertAdjacentElement('afterend', mmenu);

    $$('[data-cta]').forEach(function (el) {
        el.innerHTML = '<h2 data-i18n="cta.title"></h2><p class="lead" data-i18n="cta.sub"></p><div class="store-row">' + STORES + '</div>';
    });
    $$('[data-stores]').forEach(function (el) { el.innerHTML = STORES; });

    $$('[data-footer]').forEach(function (el) {
        el.innerHTML =
            '<div class="wrap"><div class="foot-top">' +
                '<div class="foot-brand">' +
                    '<a href="' + ROOT + 'index.html" aria-label="Showup"><img src="' + ROOT + 'assets/images/logo-light.svg" alt="Showup"></a>' +
                    '<p data-i18n="footer.desc"></p>' +
                    '<div class="foot-meta">' +
                        '<div class="social"><a href="' + INSTAGRAM[lang()] + '" data-instagram target="_blank" rel="noopener" data-i18n-aria="footer.instagram">' + ICON.insta + '</a></div>' +
                        '<span data-i18n="footer.copyright"></span>' +
                    '</div>' +
                '</div>' +
                '<nav class="foot-links" aria-label="Footer">' +
                    '<a data-page-link="pricing" data-i18n="footer.pricing"></a>' +
                    '<a data-page-link="help" data-i18n="footer.help"></a>' +
                    '<a data-page-link="contact" data-i18n="footer.contact"></a>' +
                    '<a data-page-link="legal/privacy" data-i18n="footer.privacy"></a>' +
                    '<a data-page-link="legal/terms" data-i18n="footer.terms"></a>' +
                '</nav>' +
            '</div></div>';
    });

    /* ---------- Use-case banners: data-banners="all" or "except:gyms" ---------- */
    $$('[data-banners]').forEach(function (el) {
        var spec = el.getAttribute('data-banners');
        var skip = spec.indexOf('except:') === 0 ? spec.slice(7) : '';
        el.innerHTML = USES.filter(function (u) { return u.id !== skip; }).map(function (u) {
            // The name and its pitch on the tinted panel, the button alone on the white strip.
            return '<a class="banner" href="' + ROOT + u.id + '.html" style="--hue: ' + u.hue + '">' +
                '<div class="banner-panel">' +
                    '<h3 data-i18n="use.' + u.id + '.name"></h3>' +
                    '<p data-i18n="use.' + u.id + '.pitch"></p>' +
                '</div>' +
                '<div class="banner-bottom"><span class="more"><span data-i18n="use.more"></span>' + ICON.arrow + '</span></div>' +
            '</a>';
        }).join('');
    });

    /* ---------- Copy ---------- */
    // Pages with a Korean twin on the current site: pricing → pricing-ko.html
    function pageHref(p, l) { return ROOT + p + ((l || lang()) === 'ko' ? '-ko' : '') + '.html'; }

    function applyLang() {
        $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
        $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
        $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
        $$('[data-page-link]').forEach(function (el) {
            el.href = pageHref(el.getAttribute('data-page-link'));
            if (el.closest('.nav-links, .mmenu') && el.getAttribute('data-page-link') === page) el.setAttribute('aria-current', 'page');
        });
        $$('[data-instagram]').forEach(function (el) { el.href = INSTAGRAM[lang()]; });
        $('#langLabel').textContent = lang() === 'ko' ? 'KR' : 'EN';
        $$('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-current', String(b.getAttribute('data-set-lang') === lang())); });
        if (T[lang()]['page.title']) document.title = t('page.title');
        var dir = lang() === 'ko' ? 'ko' : 'en';
        $$('img[data-shot]').forEach(function (img) {
            // Light shots with the Dynamic Island painted out, kept in shots/ apart from
            // assets/screenshots (the old pages' light + dark set).
            var src = ROOT + 'shots/' + dir + '/' + img.getAttribute('data-shot') + '.webp';
            if (img.getAttribute('src') !== src) img.setAttribute('src', src);
        });
        if (clips) clips.setLang(dir);
    }
    function setLang(l) {
        l = l === 'ko' ? 'ko' : 'en';
        localStorage.setItem('lang', l);
        // One file per language: open the other one, keeping the place on the page.
        if (TWIN) { if (l !== lang()) location.href = pageHref(TWIN, l) + location.hash; return; }
        root.lang = l;
        applyLang();
    }

    /* ---------- Nav behaviour ---------- */
    var getAppBtn = $('#getAppBtn'), getAppPop = $('#getAppPop');
    var langBtn = $('#langBtn'), langPop = $('#langPop');
    var menuBtn = $('#menuBtn');

    function closePops() {
        getAppPop.classList.remove('open'); getAppBtn.setAttribute('aria-expanded', 'false');
        langPop.classList.remove('open'); langBtn.setAttribute('aria-expanded', 'false');
    }
    function togglePop(btn, pop) {
        var open = !pop.classList.contains('open');
        closePops();
        pop.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
    }
    var ua = navigator.userAgent;
    var isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/.test(ua);

    // On a phone, "Get the app" goes straight to that phone's store; elsewhere it shows both.
    getAppBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (isIOS) { location.href = APP_STORE; return; }
        if (isAndroid) { location.href = PLAY_STORE; return; }
        togglePop(getAppBtn, getAppPop);
    });
    langBtn.addEventListener('click', function (e) { e.stopPropagation(); togglePop(langBtn, langPop); });
    [getAppPop, langPop].forEach(function (p) { p.addEventListener('click', function (e) { e.stopPropagation(); }); });
    document.addEventListener('click', closePops);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePops(); setMenu(false); } });
    $$('[data-set-lang]').forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); closePops(); });
    });

    function setMenu(open) {
        mmenu.classList.toggle('open', open);
        navEl.classList.toggle('menu-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        document.body.style.overflow = open ? 'hidden' : '';
    }
    menuBtn.addEventListener('click', function () { setMenu(!mmenu.classList.contains('open')); });
    $$('[data-close-menu]').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    matchMedia('(min-width: 901px)').addEventListener('change', function (e) { if (e.matches) setMenu(false); });

    /* ---------- Clips: four categories on top, that category's clips as chips under the phone.
       Owner 12-16: nothing moves on by itself. The chosen clip plays once (its chip fills as it
       plays), then waits on its last frame with a replay button. ---------- */
    var clips = (function () {
        var section = $('#features.clips');
        if (!section) return null;
        var phone = $('.phone', section);
        var screen = $('#clipScreen');
        var chipsEl = $('#clipChips');
        var catsEl = $('#clipCats');
        var chips = $$('.chip', chipsEl);
        var cats = $$('.clip-cat', catsEl);
        var subs = $$('.clip-cat-sub', section);
        var replay = $('#clipReplay');
        var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Languages with recorded clips: shots/<lang>/clips/clipN.mp4 (+ clipN.jpg, its first
        // frame). Any other language shows each chip's still, and so does a chip whose
        // data-clip-langs leaves the language out.
        var CLIP_LANGS = { ko: true, en: true };
        var active = 0, inView = false, built = '', media = [], video = false;
        // The chosen clip: 'ready' (not started), 'playing', 'done' (played once, waits).
        // Reduced motion stays on 'ready' until the play button.
        var state = 'ready';

        function catOf(i) { return chips[i].getAttribute('data-cat'); }
        function firstOf(cat) {
            for (var k = 0; k < chips.length; k++) if (catOf(k) === cat) return k;
            return 0;
        }

        function build(dir) {
            video = !!CLIP_LANGS[dir];
            if (built === dir) return;
            built = dir;
            screen.innerHTML = chips.map(function (c, k) {
                // data-clip-langs="ko": a clip recorded only in those languages; others show its still.
                var langs = c.getAttribute('data-clip-langs');
                if (video && (!langs || langs.split(' ').indexOf(dir) >= 0)) {
                    var base = ROOT + 'shots/' + dir + '/clips/clip' + c.getAttribute('data-clip');
                    return '<video class="clip-shot" muted playsinline disablepictureinpicture preload="' + (k ? 'none' : 'auto') +
                        '" poster="' + base + '.jpg" src="' + base + '.mp4"></video>';
                }
                return '<img class="clip-shot" src="' + ROOT + 'shots/' + dir + '/' + c.getAttribute('data-shot') + '.webp" alt="" decoding="async"' +
                    (k ? ' loading="lazy"' : '') + ' draggable="false">';
            }).join('');
            media = $$('.clip-shot', screen);
            section.classList.toggle('has-video', video);
            media.forEach(function (m, k) {
                if (m.tagName === 'VIDEO') m.addEventListener('ended', function () { if (k === active) { state = 'done'; sync(); } });
            });
        }
        function relabel() {
            media.forEach(function (m, k) {
                var label = chips[k].textContent.trim();
                if (m.tagName === 'VIDEO') m.setAttribute('aria-label', label); else m.alt = label;
            });
        }
        // Only the chosen clip plays, only while the phone is on screen, and only once.
        function sync() {
            var v = media[active];
            var isVideo = !!v && v.tagName === 'VIDEO';
            media.forEach(function (m, k) {
                if (m.tagName !== 'VIDEO') return;
                if (k !== active || state !== 'playing' || !inView || document.hidden) { if (!m.paused) m.pause(); return; }
                m.preload = 'auto';
                var p = m.play();
                if (p && p.catch) p.catch(function () {});
            });
            replay.hidden = !isVideo || state === 'playing';
            replay.classList.toggle('is-done', state === 'done');
            replay.setAttribute('aria-label', t(state === 'done' ? 'clips.replay' : 'clips.play') + ': ' + chips[active].textContent.trim());
        }
        // A clip's chip fills with the clip's own time, so it reaches the end as the clip does.
        (function tick() {
            requestAnimationFrame(tick);
            var v = media[active];
            if (!video || !v || !v.duration) return;
            $('.chip-fill', chips[active]).style.transform = 'scaleX(' + Math.min(1, v.currentTime / v.duration) + ')';
        })();
        function showCat(cat) {
            cats.forEach(function (c) {
                var on = c.getAttribute('data-cat') === cat;
                c.classList.toggle('is-active', on);
                c.setAttribute('aria-selected', String(on));
                c.tabIndex = on ? 0 : -1;
            });
            subs.forEach(function (p) { p.hidden = p.getAttribute('data-cat-sub') !== cat; });
            chips.forEach(function (c) { c.hidden = c.getAttribute('data-cat') !== cat; });
        }
        // play: start the clip now (a click). Otherwise it starts when the phone comes on
        // screen, unless reduced motion asks for the play button.
        function setActive(i, play) {
            i = (i + chips.length) % chips.length;
            chips.forEach(function (c, k) {
                c.classList.toggle('is-active', k === i);
                c.setAttribute('aria-selected', String(k === i));
                c.tabIndex = k === i ? 0 : -1;
                $('.chip-fill', c).style.transform = '';
            });
            media.forEach(function (m, k) {
                m.classList.toggle('is-active', k === i);
                m.classList.toggle('is-prev', k < i);
            });
            screen.setAttribute('aria-labelledby', chips[i].id);
            active = i;
            showCat(catOf(i));
            if (media[i] && media[i].tagName === 'VIDEO') { try { media[i].currentTime = 0; } catch (e) { /* not loaded yet */ } }
            state = play || !reduceMotion ? 'playing' : 'ready';
            sync();
        }

        cats.forEach(function (c) {
            c.addEventListener('click', function () { setActive(firstOf(c.getAttribute('data-cat')), true); });
        });
        chips.forEach(function (c, k) {
            c.addEventListener('click', function () { setActive(k, true); });
        });
        replay.addEventListener('click', function () {
            try { media[active].currentTime = 0; } catch (e) { /* not loaded yet */ }
            state = 'playing';
            sync();
        });
        // Arrow keys move between tabs: the four categories, or the chips of one category.
        function step(e) { return e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; }
        catsEl.addEventListener('keydown', function (e) {
            var d = step(e);
            if (!d) return;
            e.preventDefault();
            var ci = cats.findIndex(function (c) { return c.getAttribute('data-cat') === catOf(active); });
            var next = cats[(ci + d + cats.length) % cats.length];
            setActive(firstOf(next.getAttribute('data-cat')), true);
            next.focus();
        });
        chipsEl.addEventListener('keydown', function (e) {
            var d = step(e);
            if (!d) return;
            e.preventDefault();
            var same = chips.filter(function (c) { return c.getAttribute('data-cat') === catOf(active); });
            var next = same[(same.indexOf(chips[active]) + d + same.length) % same.length];
            setActive(chips.indexOf(next), true);
            next.focus();
        });

        // Swipe the phone left or right for the next or previous clip (across categories).
        var startX = null, startY = 0;
        phone.addEventListener('pointerdown', function (e) { if (e.target.closest('.clip-replay')) return; startX = e.clientX; startY = e.clientY; });
        phone.addEventListener('pointerup', function (e) {
            if (startX === null) return;
            var dx = e.clientX - startX, dy = e.clientY - startY;
            startX = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) setActive(active + (dx < 0 ? 1 : -1), true);
        });
        phone.addEventListener('pointercancel', function () { startX = null; });

        document.addEventListener('visibilitychange', sync);
        new IntersectionObserver(function (entries) {
            inView = entries[0].isIntersecting;
            sync();
        }, { threshold: 0.5 }).observe(phone);

        return {
            // Called by applyLang: the clips (or stills) of that language, then their labels.
            setLang: function (dir) {
                var changed = built !== dir;
                build(dir);
                relabel();
                if (changed) setActive(active, false); else sync();
            }
        };
    })();

    applyLang();
})();

/* ============================================================
   Start guides: each step shows one clip (<figure class="phone step-clip">). It plays once as it
   comes into view, pauses while out of view, and then waits with a replay button: nothing plays
   again by itself. With reduced motion it waits for the play button.
   ============================================================ */
(function () {
    'use strict';
    var figs = document.querySelectorAll('.step-clip');
    if (!figs.length) return;
    var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ko = (document.documentElement.lang || '').indexOf('ko') === 0;
    var LABEL = { play: ko ? '재생' : 'Play', replay: ko ? '다시 보기' : 'Replay' };

    Array.prototype.forEach.call(figs, function (fig) {
        var video = fig.querySelector('video');
        var button = fig.querySelector('.clip-replay');
        if (!video || !button) return;
        // 'ready' (not started), 'playing', 'done' (played to the end, waits for the button)
        var state = 'ready', inView = false;
        video.muted = true;

        function showButton() {
            button.hidden = state === 'playing' || (state === 'ready' && !reduceMotion);
            button.classList.toggle('is-done', state === 'done');
            button.setAttribute('aria-label', state === 'done' ? LABEL.replay : LABEL.play);
        }
        function play() {
            state = 'playing';
            showButton();
            var p = video.play();
            // A browser that refuses to start it (low power mode) gets the play button instead.
            if (p && p.catch) p.catch(function () {
                if (state === 'playing' && video.paused) { state = 'ready'; reduceMotion = true; showButton(); }
            });
        }
        function sync() {
            var visible = inView && !document.hidden;
            if (state === 'playing') {
                if (!visible) video.pause();
                else if (video.paused) play();
            } else if (state === 'ready' && visible && !reduceMotion) {
                play();
            }
        }

        video.addEventListener('ended', function () { state = 'done'; showButton(); });
        button.addEventListener('click', function () {
            if (state === 'done') video.currentTime = 0;
            play();
        });
        document.addEventListener('visibilitychange', sync);
        new IntersectionObserver(function (entries) {
            inView = entries[0].isIntersecting;
            sync();
        }, { threshold: 0.6 }).observe(fig);
        showButton();
    });
})();
