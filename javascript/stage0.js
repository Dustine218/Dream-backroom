alert("sommeil paradoxal..");

let dialogueFullText = "";
let introMusicStarted = false;

function startIntroMusic() {
    if (introMusicStarted) {
        return;
    }

    const bgm = document.getElementById('bgmIntro');
    if (!bgm) {
        return;
    }

    bgm.volume = 0.18;
    bgm.play().then(() => {
        introMusicStarted = true;
    }).catch(() => {
        // Si le navigateur bloque la lecture, on réessaiera au prochain clic utilisateur.
    });
}

function startWakeSequence() {
    const wakeBtn = document.getElementById('WakeUp');
    const wakeImage = document.getElementById('wakeImage');
    const introText = document.getElementById('introText');
    const nextStep = document.getElementById('nextStep');

    startIntroMusic();

    wakeBtn.classList.add('hidden');
    wakeImage.classList.remove('hidden');
    introText.classList.remove('hidden');
    nextStep.classList.remove('hidden');

    requestAnimationFrame(() => {
        wakeImage.classList.add('visible');
    });
}

function typeGuideDialogue() {
    const guideText = document.getElementById('guideText');
    const acceptHelpBtn = document.getElementById('acceptHelp');

    if (!guideText || !acceptHelpBtn) {
        return;
    }

    if (!dialogueFullText) {
        dialogueFullText = guideText.textContent.replace(/\s+/g, ' ').trim();
    }

    guideText.textContent = '';
    acceptHelpBtn.classList.add('hidden');

    let i = 0;
    const timer = setInterval(() => {
        i += 1;
        guideText.textContent = dialogueFullText.slice(0, i);

        if (i >= dialogueFullText.length) {
            clearInterval(timer);
            acceptHelpBtn.classList.remove('hidden');
        }
    }, 22);
}

function goToStory() {
    const wakeScene = document.getElementById('wakeScene');
    const storyScene = document.getElementById('storyScene');

    wakeScene.classList.add('hidden');
    storyScene.classList.remove('hidden');
    typeGuideDialogue();
}

function goToStage1() {
    const overlay = document.getElementById('transitionOverlay');

    if (overlay) {
        overlay.classList.remove('hidden');
    }

    setTimeout(() => {
        window.location.replace('./stage_1.html');
    }, 2000);
}

let debutchrono = 30 * 60;
const timerElement = document.getElementById('timer');

setInterval(() => {
    if (!timerElement) {
        return;
    }

    let minutes = parseInt(debutchrono / 60, 10);
    let seconds = parseInt(debutchrono % 60, 10);

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timerElement.innerText = `${minutes}:${seconds}`;
    debutchrono = debutchrono <= 0 ? 0 : debutchrono - 1;
}, 1000);
