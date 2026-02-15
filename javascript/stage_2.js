window.addEventListener('DOMContentLoaded', () => {
    bindStageNav({
        prev: './stage_1.html',
        next: null
    });

    const nextBtn = document.getElementById('nextStage');
    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.textContent = 'FIN';
    }
});
