let stage6MusicStarted = false;

function startStage6Music() {
    if (stage6MusicStarted) {
        return;
    }

    const bgm = document.getElementById('bgmStage6');
    if (!bgm) {
        return;
    }

    bgm.volume = 0.16;
    bgm.play().then(() => {
        stage6MusicStarted = true;
    }).catch(() => {
        // Le navigateur peut bloquer avant interaction utilisateur.
    });
}

window.addEventListener('click', startStage6Music, { once: true });
window.addEventListener('keydown', startStage6Music, { once: true });
