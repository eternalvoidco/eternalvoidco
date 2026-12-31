// The links remain visible without JavaScript. Desktop uses the original masthead.
(() => {
    const toggle = document.querySelector('.ev-page-toggle');
    if (!toggle) return;
    const header = toggle.closest('header');
    const setOpen = open => {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.textContent = open ? toggle.dataset.close : toggle.dataset.open;
    };
    toggle.hidden = false;
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || toggle.getAttribute('aria-expanded') !== 'true' || !toggle.offsetWidth) return;
        setOpen(false);
        toggle.focus();
    });
    document.addEventListener('click', event => {
        if (!header.contains(event.target) && toggle.getAttribute('aria-expanded') === 'true') setOpen(false);
    });
})();
