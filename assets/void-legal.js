(function () {
    var allowed = ['en', 'fr', 'it', 'de'];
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

    document.querySelectorAll('[data-lang-btn]').forEach(function (button) {
        button.addEventListener('click', function () {
            apply(button.getAttribute('data-lang-btn'));
        });
    });

    apply(lang);
})();
