

(() => {
    const greek = v => ((v || '').trim().match(/^[Α-Ω]$/) || [''])[0];
    const splitLetters = v => String(v || '').split(/[-–—,/\\\s]+/).map(greek).filter(Boolean);
    function collectLettersInOrder(block) {
        const letters = [];
        const seen = new Set();
        const add = l => {
            if (!l || seen.has(l)) return;
            seen.add(l);
            letters.push(l);
        };
        splitLetters(block.dataset.letter).forEach(add);
        block.querySelectorAll('.entry-row[data-letter], .sub-entry-row[data-letter], .col-letter').forEach(el => {
            if (el.dataset && el.dataset.letter) splitLetters(el.dataset.letter).forEach(add);
            if (el.classList && el.classList.contains('col-letter')) add(greek(el.textContent));
        });
        return letters;
    }
    function refreshPageIndicatorLetters() {
        document.querySelectorAll('.searchable-block').forEach(block => {
            const indicator = block.querySelector('.page-indicator');
            if (!indicator) return;
            const spans = indicator.querySelectorAll('span');
            const rightSpan = spans[spans.length - 1];
            if (!rightSpan) return;
            const letters = collectLettersInOrder(block);
            rightSpan.classList.add('page-badge-right');
            rightSpan.textContent = letters.join(' ');
            rightSpan.classList.toggle('is-empty', !letters.length);
            rightSpan.setAttribute('aria-label', letters.length ? ('Γράμματα σελίδας ' + letters.join(', ')) : '');
        });
    }
    refreshPageIndicatorLetters();
})();

