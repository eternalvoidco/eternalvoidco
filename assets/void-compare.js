(function () {
    var form = document.getElementById('seoCompare');
    var out = document.getElementById('seoCompareOut');
    if (!form || !out) return;

    var chart = {
        S: { chest: 58, length: 71, shoulder: 55, sleeve: 23 },
        M: { chest: 60, length: 73, shoulder: 57, sleeve: 24 },
        L: { chest: 62, length: 75, shoulder: 59, sleeve: 25 },
        XL: { chest: 64, length: 77, shoulder: 61, sleeve: 26 }
    };
    var measured = { 'endzustand-tee': true, 'levitate-tee': true };
    var labels = {
        chest: form.getAttribute('data-chest') || 'Chest width',
        length: form.getAttribute('data-length') || 'Body length',
        shoulder: form.getAttribute('data-shoulder') || 'Shoulder width',
        sleeve: form.getAttribute('data-sleeve') || 'Sleeve length'
    };

    function row(slug, size) {
        if (!measured[slug] || !chart[size]) return null;
        return chart[size];
    }

    function nameOf(select) {
        var option = select.options[select.selectedIndex];
        return option ? option.textContent : select.value;
    }

    function render() {
        var a = form.elements.a.value;
        var b = form.elements.b.value;
        var size = form.elements.size.value;
        var left = row(a, size);
        var right = row(b, size);
        if (!left || !right) {
            out.innerHTML = '<p>' + (form.getAttribute('data-missing') || out.getAttribute('data-missing') || 'No published measurement for this selection.') + '</p>';
            return;
        }
        var keys = ['chest', 'length', 'shoulder', 'sleeve'];
        var body = keys.map(function (key) {
            var diff = right[key] - left[key];
            var sign = diff > 0 ? '+' : '';
            return '<tr><th scope="row">' + labels[key] + '</th><td>' + left[key] + ' cm</td><td>' + right[key] + ' cm</td><td>' + sign + diff + ' cm</td></tr>';
        }).join('');
        out.innerHTML = '<table class="seo-table"><thead><tr><th>' + (form.getAttribute('data-measure') || 'Measure') + '</th><th>' + nameOf(form.elements.a) + '</th><th>' + nameOf(form.elements.b) + '</th><th>' + (form.getAttribute('data-difference') || 'Difference') + '</th></tr></thead><tbody>' + body + '</tbody></table>';
    }

    form.addEventListener('change', render);
    render();
})();
