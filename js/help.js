/* ============================================================
   Help Center: a hub (search + category cards) and one article
   at a time, picked by the URL's #hash. The categories and copy
   come from window.HELP, written by _tools/gen_pages.py.
   ============================================================ */
(function () {
    'use strict';

    var H = window.HELP;
    var C = H.copy;
    function $(sel, el) { return (el || document).querySelector(sel); }
    function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

    var hub = $('#helpHub'), doc = $('#helpDoc');
    var articles = $$('.help-article');
    var byId = {};
    articles.forEach(function (a) { byId[a.getAttribute('data-article')] = a; });

    // Which category each article sits in, and its short title from the sidebar.
    var catOf = {}, titleOf = {};
    H.cats.forEach(function (c) {
        c.articles.forEach(function (a) { catOf[a.id] = c; titleOf[a.id] = a.title; });
    });

    var sideTitle = $('#sideTitle'), sideNav = $('#sideNav');
    var sideToggle = $('#sideToggle'), sideCurrent = $('#sideCurrent');
    var crumbCat = $('#crumbCat');
    var baseTitle = document.title;

    function setSideOpen(open) {
        doc.classList.toggle('side-open', open);
        sideToggle.setAttribute('aria-expanded', String(open));
    }
    sideToggle.addEventListener('click', function () { setSideOpen(!doc.classList.contains('side-open')); });

    function show(id) {
        var a = byId[id];
        if (!a) {
            hub.hidden = false; doc.hidden = true;
            document.title = baseTitle;
            return;
        }
        var cat = catOf[id];
        hub.hidden = true; doc.hidden = false;
        articles.forEach(function (x) { x.hidden = x !== a; });
        sideTitle.textContent = cat.name;
        sideNav.innerHTML = cat.articles.map(function (it) {
            return '<a href="#' + it.id + '"' + (it.id === id ? ' aria-current="page"' : '') + '>' + esc(it.title) + '</a>';
        }).join('');
        sideCurrent.textContent = cat.name + ' · ' + titleOf[id];
        crumbCat.textContent = cat.name;
        crumbCat.href = '#' + cat.articles[0].id;
        var h1 = $('h1', a);
        document.title = (h1 ? h1.textContent.trim() : titleOf[id]) + ' — ' + baseTitle;
        setSideOpen(false);
    }

    function route() {
        show((location.hash || '').slice(1));
        window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', route);

    /* ---------- Search: every word must appear in the article ---------- */
    var index = articles.map(function (a) {
        var h1 = $('h1', a);
        return {
            id: a.getAttribute('data-article'),
            title: titleOf[a.getAttribute('data-article')] || (h1 ? h1.textContent.trim() : ''),
            cat: catOf[a.getAttribute('data-article')] ? catOf[a.getAttribute('data-article')].name : '',
            text: a.textContent.replace(/\s+/g, ' ').toLowerCase()
        };
    });

    $$('[data-help-search]').forEach(function (box) {
        var input = $('input', box), out = $('.hsearch-results', box);
        function close() { out.hidden = true; box.classList.remove('has-results'); }
        function run() {
            var q = input.value.trim().toLowerCase();
            if (!q) { close(); return; }
            var words = q.split(/\s+/);
            var hits = index.filter(function (it) {
                return words.every(function (w) { return it.text.indexOf(w) !== -1 || it.title.toLowerCase().indexOf(w) !== -1; });
            }).sort(function (x, y) {
                // Title matches first
                return (y.title.toLowerCase().indexOf(q) !== -1) - (x.title.toLowerCase().indexOf(q) !== -1);
            }).slice(0, 8);
            out.innerHTML = hits.length
                ? hits.map(function (h) { return '<a href="#' + h.id + '"><span class="r-title">' + esc(h.title) + '</span><span class="r-cat">' + esc(h.cat) + '</span></a>'; }).join('')
                : '<p class="r-empty">' + esc(C.noResults) + '</p>';
            out.hidden = false;
            box.classList.add('has-results');
        }
        input.addEventListener('input', run);
        input.addEventListener('focus', run);
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { input.value = ''; close(); }
            if (e.key === 'Enter') { var first = $('a', out); if (first) { first.click(); } }
        });
        out.addEventListener('click', function (e) {
            if (e.target.closest('a')) { input.value = ''; close(); input.blur(); }
        });
        document.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
    });

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    route();
})();
