(function () {
    var allowed = ['en', 'fr', 'it', 'de'];
    var compact = window.matchMedia('(max-width: 820px)');
    var lang = 'en';
    try {
        var saved = window.localStorage.getItem('voidLanguage');
        if (allowed.indexOf(saved) !== -1) lang = saved;
    } catch (e) {}

    function apply(next) {
        lang = next;
        document.documentElement.lang = next;
        document.querySelectorAll('[data-legal]').forEach(function (block) {
            block.hidden = block.getAttribute('data-legal') !== next;
        });
        document.querySelectorAll('[data-lang-btn]').forEach(function (button) {
            button.setAttribute('aria-pressed', button.getAttribute('data-lang-btn') === next ? 'true' : 'false');
        });
        var title = document.querySelector('[data-legal="' + next + '"] [data-doc-title]');
        if (title) document.title = title.getAttribute('data-doc-title');
        try { window.localStorage.setItem('voidLanguage', next); } catch (e) {}
    }

    document.querySelectorAll('.contents').forEach(function (nav) {
        var label = nav.querySelector('p');
        var button = document.createElement('button');
        button.type = 'button';
        button.textContent = label.textContent;
        label.replaceChildren(button);
        function expand(open) {
            nav.classList.toggle('closed', !open);
            button.setAttribute('aria-expanded', String(open));
        }
        function layout() {
            if (compact.matches) label.replaceChildren(button);
            else label.textContent = button.textContent;
            expand(!compact.matches);
        }
        button.addEventListener('click', function () { expand(nav.classList.contains('closed')); });
        nav.addEventListener('click', function (event) {
            if (compact.matches && event.target.closest('a')) expand(false);
        });
        compact.addEventListener('change', layout);
        layout();
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (button) {
        button.addEventListener('click', function () {
            if (location.hash) history.replaceState(null, '', location.pathname + location.search);
            apply(button.getAttribute('data-lang-btn'));
        });
    });

    function followAnchor() {
        var heading = document.getElementById(location.hash.slice(1));
        var section = heading && heading.closest('[data-legal]');
        if (section) {
            apply(section.dataset.legal);
            heading.scrollIntoView();
        } else apply(lang);
    }
    window.addEventListener('hashchange', followAnchor);
    followAnchor();
})();
