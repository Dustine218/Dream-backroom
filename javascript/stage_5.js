function Verifypaswd() {
    const real = document.getElementById("pass").value;
    const verif = document.getElementById("username").value;
    const messageEl = document.getElementById("message");
   
    if (verif === real) {
        window.location.href = "THE_END.html";
        return true;
    } else {
        if (messageEl) messageEl.textContent = "non, ce n'est pas ça.";
        return false;
    }
}
let stage5MusicStarted = false;

function startStage5Music() {
    if (stage5MusicStarted) {
        return;
    }

    const bgm = document.getElementById('bgmStage5');
    if (!bgm) {
        return;
    }

    bgm.volume = 0.16;
    bgm.play().then(() => {
        stage5MusicStarted = true;
    }).catch(() => {
        // Le navigateur peut bloquer avant interaction utilisateur.
    });
}

window.addEventListener('click', startStage5Music, { once: true });
window.addEventListener('keydown', startStage5Music, { once: true });



window.addEventListener('DOMContentLoaded', startStage5Music);

