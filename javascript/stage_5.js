window.addEventListener('DOMContentLoaded', () => {
    bindStageNav({
        prev: './stage_4.html',
        next: null
    });

    const nextBtn = document.getElementById('nextStage');
    if (nextBtn) {
        nextBtn.disabled = true;
    }
});
