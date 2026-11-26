/* ─────────────────────────────────────────────────────────────────────────────
   EV FOR ARTISTS — /for-artists
   ─────────────────────────────────────────────────────────────────────────────
   Four things live here: the language, the hero's reveal, the restrained
   scroll reveals, and the submission form.

   The hero's reveal is not started by this file's own clock. void-passage.js
   fires `void:reveal` with the schedule it is working to, and everything below
   is timed against that one timeline — the title is drawn in behind the
   panel's edge, not after it. A direct visit gets the same beats in a shorter
   window; back and forward get none at all.
   ───────────────────────────────────────────────────────────────────────── */
(function voidArtists() {
    'use strict';

    var root = document.documentElement;
    var $ = function (id) { return document.getElementById(id); };
    var calm = function () { return root.classList.contains('reduce-motion'); };

    // ══ Language ══════════════════════════════════════════════════════════
    // The house's stored choice, as the fragrance page reads it. EV for
    // Artists is the programme's name and is never translated.
    var I18N = window.VOID_ARTISTS_I18N || { en: {} };
    var lang = 'en';
    try {
        var saved = localStorage.getItem('voidLanguage');
        if (saved && I18N[saved]) lang = saved;
    } catch (e) { /* storage blocked */ }

    function t(key) {
        return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || '';
    }

    // ══ Intake state ══════════════════════════════════════════════════════
    // One flag decides every primary action on the page — the header link,
    // the hero, the action after the editorial, and the heading of the
    // section they all lead to. All of them link to /for-artists/submit.
    // Closed, they offer the notification form and that path lands on it;
    // open, they offer the submission and it lands on the form's first field
    // (see the route table at the end of this section). The markup is
    // written closed, so a visitor without script is never sent to a form
    // that is not there.
    var OPEN = intakeOpen();
    root.setAttribute('data-intake', OPEN ? 'open' : 'closed');

    function applyLanguage() {
        root.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var v = t(el.dataset.i18n);
            if (v) el.textContent = v;
        });
        document.querySelectorAll('[data-i18n-intake]').forEach(function (el) {
            var v = t(el.dataset.i18nIntake + (OPEN ? 'Open' : 'Closed'));
            if (v) el.textContent = v;
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var v = t(el.dataset.i18nHtml);
            if (v) el.innerHTML = v;
        });
        // Alt text is content, not decoration: these plates describe the
        // garment, so they translate with everything else. The VOID Lab
        // artwork is the one image that does not: its alt is the brand name,
        // the same in every language, and carries no data-i18n-alt.
        document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
            var v = t(el.dataset.i18nAlt);
            if (v) el.alt = v;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var v = t(el.dataset.i18nPlaceholder);
            if (v) el.placeholder = v;
        });
        document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
            var v = t(el.dataset.i18nAriaLabel);
            if (v) el.setAttribute('aria-label', v);
        });
        var btn = $('arLangButton');
        if (btn) btn.textContent = lang.toUpperCase();
        document.querySelectorAll('.ar-lang-option').forEach(function (el) {
            el.setAttribute('aria-selected', String(el.dataset.language === lang));
        });
    }

    (function languagePicker() {
        var wrap = $('arLang');
        var button = $('arLangButton');
        if (!wrap || !button) return;

        function close() {
            wrap.classList.remove('is-open');
            button.setAttribute('aria-expanded', 'false');
        }
        button.addEventListener('click', function () {
            var open = wrap.classList.toggle('is-open');
            button.setAttribute('aria-expanded', String(open));
        });
        wrap.querySelectorAll('.ar-lang-option').forEach(function (option) {
            option.addEventListener('click', function () {
                lang = option.dataset.language;
                try { localStorage.setItem('voidLanguage', lang); } catch (e) { /* ignore */ }
                applyLanguage();
                close();
            });
        });
        document.addEventListener('click', function (event) {
            if (!wrap.contains(event.target)) close();
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') close();
        });
    })();

    applyLanguage();

    // ══ The hero's reveal ═════════════════════════════════════════════════
    // Opacity and clip only. Nothing here changes a position, so the frame a
    // word becomes readable is the frame it is already in its final place —
    // which is the whole test the entrance has to pass.
    //
    // [delay, duration] per part, measured from the moment the passage panel
    // begins to clear. The title is on the left of the frame and the panel
    // uncovers from the right, so it is drawn in behind the edge rather than
    // before it; the lines under it resolve together once the edge is past.
    var PLAN = {
        passage: {
            title:  [140, 480],
            kicker: [210, 280],
            draft:  [280, 620],
            lede:   [380, 300],
            body:   [420, 300],
            cta:    [470, 300],
            scroll: [720, 380]
        },
        // Typed, bookmarked or refreshed: the same order, roughly half the
        // window. Nobody who asked for this page directly should have to
        // watch a door they did not open.
        direct: {
            title:  [0,   420],
            kicker: [40,  260],
            draft:  [120, 520],
            lede:   [170, 260],
            body:   [210, 260],
            cta:    [260, 300],
            scroll: [460, 300]
        }
    };

    var EASE_SETTLE = 'cubic-bezier(0.16, 1, 0.3, 1)';
    var EASE_ARRIVE = 'cubic-bezier(0.4, 0, 0.2, 1)';

    // How far into the passage's timeline this file is running. Deferred
    // scripts run in order and void-passage.js is first, so by the time this
    // one parses the panel has already been moving for a moment. Every delay
    // below is measured from the panel's own zero and this is taken off, so
    // the title is drawn in behind the edge rather than a beat after it.
    var late = 0;
    function at(part) {
        return [Math.max(0, part[0] - late), part[1]];
    }

    function fade(el, part) {
        if (!el || !part) return null;
        var when = at(part);
        return el.animate([{ opacity: 0 }, { opacity: 1 }],
            { duration: when[1], delay: when[0], easing: EASE_ARRIVE, fill: 'both' });
    }

    var revealed = false;
    function reveal(via) {
        if (revealed) return;
        revealed = true;
        window.clearTimeout(window.__arSafety);

        var zero = window.voidPassage && window.voidPassage.revealAt;
        if (via === 'passage' && typeof zero === 'number') {
            late = Math.max(0, Math.min(400, performance.now() - zero));
        }

        var hero = document.querySelector('.ar-hero');
        if (!hero) { root.classList.remove('ar-pre'); return; }

        // Already seen, or asked for a calmer site: the page is simply here.
        if (via === 'history' || calm() || typeof hero.animate !== 'function') {
            root.classList.remove('ar-pre');
            return;
        }

        var plan = PLAN[via] || PLAN.direct;
        var maskIn = hero.querySelector('.ar-mask-in');

        // The title uncovers from the right, the same way the panel's edge
        // travels, so the two read as one movement rather than two.
        if (maskIn) {
            var title = at(plan.title);
            maskIn.animate(
                [{ clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0)' }],
                { duration: title[1], delay: title[0], easing: EASE_SETTLE, fill: 'both' }
            );
        }
        fade(hero.querySelector('.ar-hero-kicker'), plan.kicker);
        fade(hero.querySelector('.ar-hero-draft'), plan.draft);
        fade(hero.querySelector('.ar-hero-lede'), plan.lede);
        fade(hero.querySelector('.ar-hero-body'), plan.body);
        fade(hero.querySelector('.ar-hero-actions'), plan.cta);
        fade(hero.querySelector('.ar-hero-scroll'), plan.scroll);

        // The CSS pre-state comes off in the same frame the animations are
        // created. Each holds its own first keyframe through its delay, so
        // nothing is visible before it is meant to be.
        root.classList.remove('ar-pre');
    }

    document.addEventListener('void:reveal', function (event) {
        reveal((event.detail && event.detail.via) || 'direct');
    });
    // void-passage.js may have fired before this file parsed, or may not be
    // present at all. Either way the hero is revealed exactly once.
    if (root.hasAttribute('data-revealed')) reveal(root.getAttribute('data-revealed'));
    window.setTimeout(function () { reveal('direct'); }, 1200);

    // ══ Header backing ════════════════════════════════════════════════════
    (function headerBacking() {
        var nav = $('arNav');
        var sentinel = $('arTopSentinel');
        if (!nav || !sentinel || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(function (entries) {
            nav.classList.toggle('is-backed', !entries[0].isIntersecting);
        }, { rootMargin: '-120px 0px 0px 0px' }).observe(sentinel);
    })();

    // ══ VOID Lab — the lettering under an inspection light ════════════════
    // Hover only, on a fine pointer, and never with the house's reduce-motion
    // switch on; touch and calm visitors see the original artwork. The layers
    // and glints are styled in void-artists.css; this decides when they move.
    //
    // One ignition per entry: a catchlight gathers on the V's upper-left
    // stroke, then a pass follows the strokes through VOID and into LAB. While
    // the pointer stays, slower glints keep moving inside the letters at their
    // own speeds and phases. Leaving cools every layer from the frame it is on;
    // coming back before it has cooled warms the same layers again without
    // restarting anything, so nothing snaps, flashes or runs twice. The whole
    // framed plate is the target, so crossing a letter's open counter cannot
    // count as leaving.
    (function labLight() {
        var plate = document.querySelector('.ar-lab-plate');
        var ink = plate && plate.querySelector('.ar-lab-ink');
        if (!ink || typeof ink.animate !== 'function' || !window.matchMedia) return;
        var css = window.CSS && CSS.supports;
        if (!css || !(CSS.supports('mask-image', 'none') || CSS.supports('-webkit-mask-image', 'none')) ||
            !CSS.supports('mix-blend-mode', 'multiply')) return;
        var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

        var IGNITE = 950, WARM_FRESH = 140, WARM_BACK = 300, COOL = 500;
        var layers = {}, glints = {}, built = false;
        var running = [], masters = [], lit = false, inside = false;

        // The pass, as [offset, x, y, scale, rotate°, opacity] with x and y in
        // fractions of the ink box. It holds on the V for the first ~180ms
        // while it gathers, runs down the V's arm, broadens across the O,
        // catches the I's edge, crosses the D, then turns through the L, the
        // A's flask and the B. Not a straight bar: it curves, narrows and
        // widens as it meets a stroke or a face.
        var PASS = [
            [0,    0.045, -0.20, 0.30, -24, 0],
            [0.12, 0.050, -0.22, 0.40, -24, 1],
            [0.19, 0.060, -0.18, 0.48, -20, 1],
            [0.30, 0.130,  0.04, 0.62,  -8, 1],
            [0.40, 0.250, -0.06, 0.96,   6, 1],
            [0.50, 0.370,  0.10, 0.70,  14, 1],
            [0.58, 0.460, -0.04, 0.92,   4, 1],
            [0.66, 0.570,  0.06, 0.80,  -6, 1],
            [0.78, 0.720, -0.08, 1.06,   8, 1],
            [0.90, 0.880,  0.08, 0.90,  -4, 1],
            [1,    1.060, -0.02, 0.60, -10, 0]
        ];
        // Held hover: broad, low glints at different speeds and phases, so one
        // face settles while a neighbouring edge brightens and the mark never
        // pulses as a whole. Points are [x, y, scale, rotate°].
        var HOLD = [
            { name: 'veil',   peak: 0.55, ms: 7400,  phase: -1800, points: [[0.10, -0.05, 1, 0], [0.34, 0.10, 1.1, 8], [0.50, -0.08, 0.95, -6]] },
            { name: 'ivory',  peak: 0.9,  ms: 10600, phase: -4200, points: [[0.42, 0.08, 0.9, 10], [0.22, -0.12, 1, -4], [0.06, 0.06, 0.85, 6]] },
            { name: 'drift',  peak: 0.55, ms: 6100,  phase: 0,     points: [[0.60, -0.06, 1, -4], [0.80, 0.10, 1.08, 6], [0.97, -0.04, 0.95, 0]] },
            { name: 'spark',  peak: 0.7,  ms: 8900,  phase: -3300, points: [[0.96, 0.12, 0.9, -14], [0.74, -0.10, 1, -6], [0.62, 0.08, 0.85, -18]] },
            { name: 'settle', peak: 0.6,  ms: 7700,  phase: -2100, points: [[0.92, 0.08, 1, 0], [0.70, -0.06, 1.1, 6], [0.58, 0.10, 0.9, -4]] }
        ];

        function tf(x, y, s, r) {
            var w = ink.offsetWidth, h = ink.offsetHeight;
            return 'translate(' + (x * w).toFixed(1) + 'px,' + (y * h).toFixed(1) + 'px) translate(-50%,-50%) rotate(' + r + 'deg) scale(' + s + ')';
        }
        function pass(dx, ds, peak) {
            return PASS.map(function (p) {
                return { offset: p[0], transform: tf(p[1] + dx, p[2], p[3] * ds, p[4]), opacity: p[5] * peak };
            });
        }
        function hold(points) {
            return points.map(function (p) {
                return { transform: tf(p[0], p[1], p[2], p[3]), easing: 'cubic-bezier(0.45, 0, 0.55, 1)' };
            });
        }

        function make(tag, cls, parent) {
            var node = document.createElement(tag);
            node.className = cls;
            parent.appendChild(node);
            return node;
        }
        function build() {
            if (built) return;
            built = true;
            var light = make('span', 'ar-lab-light', ink);
            light.setAttribute('aria-hidden', 'true');
            layers.pearl = make('span', 'ar-lab-layer ar-lab-layer--pearl', light);
            layers.bronze = make('span', 'ar-lab-layer ar-lab-layer--bronze', light);
            layers.bullion = make('span', 'ar-lab-layer ar-lab-layer--bullion', light);
            [['catch', 'pearl'], ['veil', 'pearl'], ['ivory', 'pearl'],
             ['trail', 'bronze'], ['settle', 'bronze'],
             ['body', 'bullion'], ['core', 'bullion'], ['drift', 'bullion'], ['spark', 'bullion']
            ].forEach(function (g) {
                glints[g[0]] = make('i', 'ar-lab-glint ar-lab-glint--' + g[0], layers[g[1]]);
            });
        }

        // Every layer's opacity is taken from wherever it is right now, so a
        // cool-down that is interrupted, or a warm-up that is, carries on from
        // that exact frame.
        function fade(to, ms, easing) {
            var names = ['pearl', 'bronze', 'bullion'];
            var from = names.map(function (n) { return parseFloat(getComputedStyle(layers[n]).opacity) || 0; });
            masters.forEach(function (a) { a.cancel(); });
            masters = names.map(function (n, i) {
                return layers[n].animate([{ opacity: from[i] }, { opacity: to }], { duration: ms, easing: easing, fill: 'forwards' });
            });
            return masters[0];
        }

        function ignite() {
            running.forEach(function (a) { a.cancel(); });
            var once = { duration: IGNITE, easing: 'linear', fill: 'forwards' };   // the keyframes own the pacing
            running = [
                glints.catch.animate(pass(0, 1, 1), once),
                glints.body.animate(pass(0, 1.1, 1), once),       // bullion through the body
                glints.core.animate(pass(0.025, 0.9, 1), once),   // the champagne core, just ahead
                glints.trail.animate(pass(-0.13, 1, 0.9), once)   // antique gold deepening behind
            ];
            HOLD.forEach(function (g) {
                var node = glints[g.name];
                running.push(node.animate(hold(g.points), { duration: g.ms, delay: g.phase, iterations: Infinity, direction: 'alternate' }));
                running.push(node.animate([{ opacity: 0 }, { opacity: g.peak }], { duration: 900, delay: 600, easing: 'ease-out', fill: 'both' }));
            });
        }

        function rest() {
            running.forEach(function (a) { a.cancel(); });
            running = [];
            lit = false;
        }

        plate.addEventListener('pointerenter', function (event) {
            if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
            if (!fine.matches || calm()) return;
            build();
            inside = true;
            if (!lit) {
                lit = true;
                ignite();
                fade(1, WARM_FRESH, 'ease-out');
            } else {
                fade(1, WARM_BACK, 'cubic-bezier(0.25, 0.1, 0.25, 1)');
            }
        });
        plate.addEventListener('pointerleave', function () {
            if (!inside) return;
            inside = false;
            var cool = fade(0, COOL, 'cubic-bezier(0.4, 0, 0.2, 1)');
            cool.onfinish = function () { if (!inside && masters[0] === cool) rest(); };
        });

        // Build ahead of time, near the section, so the masks are loaded
        // before the first hover rather than fetched by it.
        if ('IntersectionObserver' in window) {
            var near = new IntersectionObserver(function (entries) {
                if (!entries[0].isIntersecting) return;
                near.disconnect();
                if (fine.matches && !calm()) build();
            }, { rootMargin: '900px 0px' });
            near.observe(plate);
        }
    })();

    // ══ VOID Lab — the gallery frame ══════════════════════════════════════
    // One antique-gold perimeter around the whole Lab, drawn as SVG on the
    // frame's own pixels so the softened corners, the angled brackets inside
    // them and the bottom diamond keep one size however tall the gallery
    // grows. A single reflection — a narrow champagne core with a longer,
    // softer antique-gold trail — runs clockwise round the same path from the
    // top centre: along the top, down the right, through the diamond at the
    // exact half-lap (which catches the light), up the left and home. Dash
    // offsets move at constant arc length, so it rounds every corner at the
    // same speed, and the dash pattern's period is the path's own length, so
    // the loop point is invisible. The lap is timed to the approved reference:
    // 9s for its frame, i.e. ~450px/s, kept as the gallery grows longer. With
    // the house's reduce-motion switch on, the finished frame stands still.
    (function labFrame() {
        var frame = document.querySelector('.ar-lab-frame');
        if (!frame || !document.createElementNS || typeof frame.animate !== 'function') return;
        var NS = 'http://www.w3.org/2000/svg';
        var SPEED = 450, MIN_LAP = 9000;
        // The reflection is a stack of 1px dashes that all end at the same
        // head: the longest and faintest are antique gold, the shortest are
        // champagne, so it reads as a bright core grading into a soft trail.
        // A wider glow would show square ends on a 1px line, so there is none.
        var CORE = 30;
        var TRAIL = [
            [330, 'rgba(199, 169, 108, 0.07)'], [290, 'rgba(201, 170, 109, 0.08)'],
            [250, 'rgba(205, 173, 111, 0.09)'], [212, 'rgba(210, 177, 114, 0.10)'],
            [176, 'rgba(217, 183, 120, 0.11)'], [142, 'rgba(225, 191, 128, 0.13)'],
            [112, 'rgba(233, 203, 145, 0.15)'], [84, 'rgba(241, 215, 164, 0.18)'],
            [60, 'rgba(247, 226, 184, 0.22)'], [42, 'rgba(252, 236, 202, 0.28)']
        ];
        var svg, base, brackets, diamond, glint, core, trails = [];
        var anims = [], len = 0, lap = 0, size = '', onScreen = true;

        function el(name, attrs, parent) {
            var node = document.createElementNS(NS, name);
            for (var k in attrs) node.setAttribute(k, attrs[k]);
            if (parent) parent.appendChild(node);
            return node;
        }
        function build() {
            svg = el('svg', { 'class': 'ar-lab-outline', 'aria-hidden': 'true', focusable: 'false' });
            var line = { fill: 'none', 'stroke-width': 1, 'stroke-linecap': 'butt' };
            base = el('path', Object.assign({ stroke: 'rgba(199, 169, 108, 0.55)' }, line), svg);
            brackets = el('path', Object.assign({ stroke: 'rgba(199, 169, 108, 0.45)', 'stroke-linejoin': 'miter' }, line), svg);
            TRAIL.forEach(function (t) {
                trails.push({ node: el('path', Object.assign({ stroke: t[1] }, line), svg), length: t[0] });
            });
            core = el('path', Object.assign({}, line, { stroke: 'rgb(255, 243, 218)', 'stroke-width': 1.2 }), svg);
            diamond = el('polygon', { fill: 'rgba(199, 169, 108, 0.85)' }, svg);
            glint = el('polygon', { fill: 'rgb(255, 241, 212)', opacity: 0 }, svg);
            frame.insertBefore(svg, frame.firstChild);
            frame.classList.add('is-drawn');
        }

        function draw() {
            var w = frame.offsetWidth, h = frame.offsetHeight;
            if (!w || !h || w + 'x' + h === size) return;
            size = w + 'x' + h;
            var small = w < 600, i = 0.5, r = small ? 14 : 20;
            var k = (small ? 6 : 8) + i, leg = small ? 7 : 10, d = small ? 12 : 16, dm = small ? 5 : 6;
            svg.setAttribute('width', w);
            svg.setAttribute('height', h + dm + 2);
            svg.setAttribute('viewBox', '0 0 ' + w + ' ' + (h + dm + 2));
            var path = 'M' + w / 2 + ' ' + i +
                'H' + (w - i - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (w - i) + ' ' + (i + r) +
                'V' + (h - i - r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (w - i - r) + ' ' + (h - i) +
                'H' + (i + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + i + ' ' + (h - i - r) +
                'V' + (i + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (i + r) + ' ' + i + 'Z';
            [base, core].concat(trails.map(function (t) { return t.node; })).forEach(function (p) { p.setAttribute('d', path); });
            // An angled bracket just inside each corner: a short leg, a 45°
            // line across the corner, a short leg.
            function bracket(sx, sy, x0, y0) {
                return 'M' + x0 + ' ' + (y0 + sy * (d + leg)) + 'V' + (y0 + sy * d) +
                    'L' + (x0 + sx * d) + ' ' + y0 + 'H' + (x0 + sx * (d + leg));
            }
            brackets.setAttribute('d', bracket(1, 1, k, k) + bracket(-1, 1, w - k, k) +
                bracket(1, -1, k, h - k) + bracket(-1, -1, w - k, h - k));
            var cx = w / 2, cy = h - i;
            var points = cx + ',' + (cy - dm) + ' ' + (cx + dm) + ',' + cy + ' ' + cx + ',' + (cy + dm) + ' ' + (cx - dm) + ',' + cy;
            diamond.setAttribute('points', points);
            glint.setAttribute('points', points);
            len = base.getTotalLength();
            run();
        }

        function run() {
            var phase = 0;
            if (anims.length && lap) phase = ((anims[0].currentTime || 0) % lap) / lap;
            anims.forEach(function (a) { a.cancel(); });
            anims = [];
            if (calm() || !len) return;
            lap = Math.max(MIN_LAP, len / SPEED * 1000);
            var opts = { duration: lap, iterations: Infinity, easing: 'linear' };
            // Each dash ends at the same head, so the trail fades behind it.
            function travel(node, length) {
                node.setAttribute('stroke-dasharray', length + ' ' + (len - length));
                anims.push(node.animate([{ strokeDashoffset: length }, { strokeDashoffset: length - len }], opts));
            }
            trails.forEach(function (t) { travel(t.node, t.length); });
            travel(core, CORE);
            // The diamond sits at exactly half the lap.
            var before = 40 / len, peak = 6 / len, after = 170 / len;
            anims.push(glint.animate([
                { offset: 0, opacity: 0 },
                { offset: 0.5 - before, opacity: 0 },
                { offset: 0.5 + peak, opacity: 0.95 },
                { offset: 0.5 + after, opacity: 0 },
                { offset: 1, opacity: 0 }
            ], opts));
            var now = document.timeline ? document.timeline.currentTime : null;
            anims.forEach(function (a) {
                if (now != null) a.startTime = now - phase * lap;
                if (!onScreen) a.pause();
            });
        }

        build();
        draw();
        if ('ResizeObserver' in window) {
            var pending = 0;
            new ResizeObserver(function () {
                if (pending) return;
                pending = requestAnimationFrame(function () { pending = 0; draw(); });
            }).observe(frame);
        } else {
            window.addEventListener('resize', draw);
        }
        // Nothing to animate while the gallery is off screen.
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                onScreen = entries[0].isIntersecting;
                anims.forEach(function (a) { if (onScreen) a.play(); else a.pause(); });
            }, { rootMargin: '200px 0px' }).observe(frame);
        }
    })();

    // ══ Scroll reveals ════════════════════════════════════════════════════
    // Once, on first sight, and nothing that could still be moving while
    // someone is reading terms or filling in a field.
    (function scrollReveals() {
        var targets = document.querySelectorAll('.ar-reveal');
        if (!targets.length) return;
        if (calm() || !('IntersectionObserver' in window)) {
            targets.forEach(function (el) { el.classList.add('is-in'); });
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                io.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
        targets.forEach(function (el) { io.observe(el); });
    })();

    // ══ Countries ═════════════════════════════════════════════════════════
    // A help, not a restriction: the field stays free text so nobody is
    // locked out by a list that does not contain where they live.
    (function countries() {
        var list = $('arCountries');
        if (!list) return;
        ['Austria', 'Belgium', 'Brazil', 'Bulgaria', 'Canada', 'Croatia', 'Czechia',
         'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary',
         'Iceland', 'India', 'Ireland', 'Italy', 'Japan', 'Latvia', 'Lithuania',
         'Luxembourg', 'Malta', 'Mexico', 'Netherlands', 'New Zealand', 'Norway',
         'Poland', 'Portugal', 'Romania', 'Serbia', 'Singapore', 'Slovakia',
         'Slovenia', 'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Ukraine',
         'United Arab Emirates', 'United Kingdom', 'United States', 'Australia'
        ].forEach(function (name) {
            var option = document.createElement('option');
            option.value = name;
            list.appendChild(option);
        });
    })();

    // ══ The submission form ═══════════════════════════════════════════════
    var MAX_BYTES = 15 * 1024 * 1024;
    var TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Intake is closed until the rate, the payouts and the legal drafts are
    // approved. `?intake=preview` only un-hides the form — the gate itself is
    // on the server, and the server lets exactly one kind of caller through a
    // closed one: an administrator on the existing allowlist, whose submission
    // is flagged as a rehearsal. So the query string reveals the form to
    // anyone; it admits nobody.
    function previewRequested() {
        try {
            return new URLSearchParams(location.search).get('intake') === 'preview';
        } catch (e) { return false; }
    }

    function intakeOpen() {
        return window.VOID_ARTISTS_INTAKE_OPEN === true || previewRequested();
    }

    // The signed-in session, when there is one, so an administrator
    // rehearsing through a closed gate is recognised. Loaded only on the
    // preview path: an artist submitting to an open gate needs no account and
    // is never asked for one.
    var sessionToken = null;
    function warmSession() {
        if (!previewRequested()) return Promise.resolve(null);
        return import('/assets/supabase-client.js')
            .then(function (mod) { return mod.getSession(); })
            .then(function (session) {
                sessionToken = session ? session.access_token : null;
                return sessionToken;
            })
            .catch(function () { return null; });
    }

    var form = $('arForm');
    var gate = $('arGate');

    if (form && gate && OPEN) {
        gate.hidden = true;
        form.hidden = false;
        warmSession();
    }

    // ══ Section paths ═════════════════════════════════════════════════════
    // Handed to the descent once the gate or the form is laid out, so a
    // direct arrival measures the page it will actually land on. Each path
    // here has its own rewrite in vercel.json; nothing else under
    // /for-artists/ is served. The legacy fragments are the ones earlier
    // versions of this page put in the address bar or in links.
    if (window.voidDescent && typeof window.voidDescent.routes === 'function') {
        window.voidDescent.routes({
            base: '/for-artists',
            sections: {
                terms: 'terms',
                // Closed, the kicker and heading: the line, the email field
                // and its button follow on the same screen, phone included.
                submit: OPEN ? 'arForm' : 'arSubmitHead'
            },
            legacy: {
                '#terms': 'terms',
                '#rights': 'terms',
                '#submit': 'submit',
                '#arGate': 'submit',
                '#arForm': 'submit',
                '#submit-what': 'submit',
                '#artists': ''
            }
        });
    }

    function setError(input, message) {
        var box = document.querySelector('.ar-field-error[data-for="' + input.id + '"]');
        if (box) {
            box.textContent = message || '';
            box.classList.toggle('is-on', Boolean(message));
        }
        input.classList.toggle('is-invalid', Boolean(message));
        if (message) input.setAttribute('aria-invalid', 'true');
        else input.removeAttribute('aria-invalid');
        return !message;
    }

    function validate() {
        var ok = true;
        var first = null;
        function check(input, message) {
            var good = setError(input, message);
            if (!good) { ok = false; if (!first) first = input; }
        }

        var name = $('arName'), email = $('arEmail'), country = $('arCountry');
        var title = $('arTitleField'), desc = $('arDesc'), link = $('arLink');
        var file = $('arFile'), terms = $('arAcceptTerms');

        check(name, name.value.trim() ? '' : t('errRequired'));
        check(email, EMAIL_RE.test(email.value.trim()) ? '' : t('errEmail'));
        check(country, country.value.trim() ? '' : t('errRequired'));
        check(title, title.value.trim() ? '' : t('errRequired'));
        check(desc, desc.value.trim() ? '' : t('errRequired'));

        if (link.value.trim()) {
            var good = false;
            try {
                var url = new URL(link.value.trim());
                good = url.protocol === 'https:' || url.protocol === 'http:';
            } catch (e) { good = false; }
            check(link, good ? '' : t('errUrl'));
        } else {
            setError(link, '');
        }

        var chosen = file.files && file.files[0];
        if (chosen) {
            if (TYPES.indexOf(chosen.type) === -1 && !/\.(pdf|jpe?g|png)$/i.test(chosen.name)) {
                check(file, t('errFileType'));
            } else if (chosen.size > MAX_BYTES) {
                check(file, t('errFileSize'));
            } else {
                setError(file, '');
            }
        } else {
            setError(file, '');
        }

        check(terms, terms.checked ? '' : t('errTerms'));

        if (first && typeof first.focus === 'function') first.focus();
        return ok;
    }

    function say(node, message, kind) {
        if (!node) return;
        node.textContent = message;
        node.classList.remove('is-error', 'is-ok');
        if (kind) node.classList.add(kind);
    }

    if (form) {
        var desc = $('arDesc');
        var count = $('arDescCount');
        if (desc && count) {
            var tick = function () { count.textContent = desc.value.length + ' / 2000'; };
            desc.addEventListener('input', tick);
            tick();
        }

        // Clear a field's complaint as soon as it is being put right.
        form.querySelectorAll('input, textarea').forEach(function (input) {
            input.addEventListener('input', function () {
                if (input.classList.contains('is-invalid')) setError(input, '');
            });
            input.addEventListener('change', function () {
                if (input.classList.contains('is-invalid')) setError(input, '');
            });
        });

        var sending = false;
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (sending) return;

            var msg = $('arFormMsg');
            if (!validate()) { say(msg, '', null); return; }

            var button = $('arSubmitBtn');
            sending = true;
            button.disabled = true;
            say(msg, t('sending'), null);

            var chosen = $('arFile').files && $('arFile').files[0];
            var fields = {
                name: $('arName').value.trim(),
                email: $('arEmail').value.trim(),
                country: $('arCountry').value.trim(),
                title: $('arTitleField').value.trim(),
                description: $('arDesc').value.trim(),
                portfolio: $('arLink').value.trim(),
                locale: lang,
                acceptTerms: true,
                acceptNews: $('arAcceptNews').checked
            };
            if (chosen) {
                // Described, not carried: the bytes go straight from here to
                // private storage over a one-shot URL the server mints. They
                // never pass through a function, so they are never in a
                // request body anything could log.
                fields.file = { name: chosen.name, type: chosen.type, size: chosen.size };
            }

            // `done` is the only place that declares success, so a half-
            // finished submission can never look finished.
            function done(data) {
                var receipt = $('arReceipt');
                var ref = $('arReceiptRef');
                if (ref) ref.textContent = data.reference || '—';
                form.hidden = true;
                if (receipt) {
                    receipt.hidden = false;
                    // A receipt that did not send is ours to retry, never a
                    // reason to ask somebody to upload their work again.
                    if (data.receiptSent === false) {
                        var note = document.createElement('p');
                        note.className = 'ar-receipt-copy';
                        note.textContent = t('errRetry');
                        receipt.appendChild(note);
                    }
                    receipt.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block: 'center' });
                }
            }

            function stop(message) {
                sending = false;
                button.disabled = false;
                say(msg, message, 'is-error');
            }

            function post(payload) {
                var headers = { 'Content-Type': 'application/json' };
                if (sessionToken) headers.Authorization = 'Bearer ' + sessionToken;
                return fetch('/api/artist-submission', {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify(payload)
                }).then(function (response) {
                    return response.json()
                        .catch(function () { return {}; })
                        .then(function (data) { return { status: response.status, data: data || {} }; });
                });
            }

            post(fields)
                .then(function (result) {
                    if (result.status !== 200 || !result.data.ok) {
                        stop(result.data.message || t('errServer'));
                        return null;
                    }
                    // No file: the submission is already in the queue.
                    if (!result.data.pending) { done(result.data); return null; }

                    var handoff = result.data;
                    return fetch(handoff.uploadUrl, {
                        method: 'PUT',
                        headers: handoff.uploadHeaders || {},
                        body: chosen
                    }).then(function (up) {
                        if (!up.ok) throw new Error('upload_failed');
                        // Only now does the submission join the queue. Until
                        // this lands it is a draft nobody will read, and the
                        // row and the file are swept together.
                        return post({ confirm: handoff.reference, token: handoff.token, path: handoff.path });
                    }).then(function (confirmed) {
                        if (confirmed.status === 200 && confirmed.data.ok) { done(confirmed.data); return null; }
                        stop(confirmed.data.message || t('errServer'));
                        return null;
                    });
                })
                .catch(function () {
                    stop(t('errNetwork'));
                });
        });
    }

    // ══ The waiting list ══════════════════════════════════════════════════
    // While intake is closed. A signup for the opening announcement only
    // (/api/artist-opening). The newsletter is a separate, unticked box.
    (function gateForm() {
        var gateForm = $('arGateForm');
        if (!gateForm) return;
        var sending = false;

        gateForm.addEventListener('submit', function (event) {
            event.preventDefault();
            if (sending) return;
            var input = $('arGateEmail');
            var msg = $('arGateMsg');
            var value = input.value.trim();
            if (!EMAIL_RE.test(value)) { say(msg, t('errEmail'), 'is-error'); input.focus(); return; }

            sending = true;
            say(msg, t('sending'), null);
            // The opening announcement, and the newsletter only if its own
            // unticked box was ticked.
            var news = $('arGateNews');
            fetch('/api/artist-opening', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: value, locale: lang, newsletter: Boolean(news && news.checked) })
            })
                .then(function (response) { return response.ok; })
                .then(function (ok) {
                    sending = false;
                    say(msg, ok ? t('gateOk') : t('gateErr'), ok ? 'is-ok' : 'is-error');
                    if (ok) input.value = '';
                })
                .catch(function () {
                    sending = false;
                    say(msg, t('gateErr'), 'is-error');
                });
        });
    })();
})();
