(function () {
    var viewer = document.getElementById('seoViewer');
    var image = document.getElementById('seoViewerImage');
    var caption = document.getElementById('seoViewerCaption');
    var link = document.getElementById('seoViewerLink');
    var closeBtn = document.getElementById('seoViewerClose');
    var flip = document.getElementById('seoViewerFlip');
    if (!viewer || !image) return;

    var state = { front: '', back: '', name: '', side: 'front', opener: null, frontLabel: 'front', backLabel: 'back' };

    function show(side) {
        state.side = side;
        image.src = side === 'back' ? state.back : state.front;
        var label = side === 'back' ? state.backLabel : state.frontLabel;
        image.alt = state.name + ' — ' + label;
        caption.textContent = state.name + ' — ' + label;
        if (flip) flip.textContent = side === 'back' ? state.frontLabel : state.backLabel;
    }

    function open(button) {
        state.front = button.getAttribute('data-front');
        state.back = button.getAttribute('data-back');
        state.name = button.getAttribute('data-name');
        state.frontLabel = button.getAttribute('data-front-label') || 'front';
        state.backLabel = button.getAttribute('data-back-label') || 'back';
        state.opener = button;
        link.href = button.getAttribute('data-href');
        show(button.getAttribute('data-start') === 'back' ? 'back' : 'front');
        viewer.hidden = false;
        closeBtn.focus();
    }

    function close() {
        viewer.hidden = true;
        if (state.opener) state.opener.focus();
    }

    document.querySelectorAll('.seo-detail-open').forEach(function (button) {
        button.addEventListener('click', function () { open(button); });
    });
    closeBtn.addEventListener('click', close);
    flip.addEventListener('click', function () { show(state.side === 'front' ? 'back' : 'front'); });
    viewer.addEventListener('click', function (event) { if (event.target === viewer) close(); });
    document.addEventListener('keydown', function (event) {
        if (viewer.hidden) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') show(state.side === 'front' ? 'back' : 'front');
    });
})();
