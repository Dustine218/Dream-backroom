function bindStageNav(options) {
    const prevBtn = document.getElementById('prevStage');
    const nextBtn = document.getElementById('nextStage');

    if (prevBtn && options.prev) {
        prevBtn.addEventListener('click', () => {
            window.location.href = options.prev;
        });
    }

    if (nextBtn && options.next) {
        nextBtn.addEventListener('click', () => {
            window.location.href = options.next;
        });
    }
}
