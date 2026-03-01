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
let stage2MusicStarted = false;
const bgmStage2 = document.getElementById('bgmStage2');

function startStage2Music() {
    if (stage2MusicStarted || !bgmStage2) {
        return;
    }

    bgmStage2.volume = 0.16;
    bgmStage2.play().then(() => {
        stage2MusicStarted = true;
    }).catch(() => {
        // Le navigateur peut bloquer avant interaction utilisateur.
    });
}

document.addEventListener('click', startStage2Music, { once: true });
document.addEventListener('keydown', startStage2Music, { once: true });
