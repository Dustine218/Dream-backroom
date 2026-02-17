alert("sommeil paradoxal..");

function startWakeSequence() {
    const wakeBtn = document.getElementById('WakeUp');
    const wakeImage = document.getElementById('wakeImage');
    const introText = document.getElementById('introText');
    const nextStep = document.getElementById('nextStep');

    // Affiche wake + "Ou suis-je.." + le bouton pour continuer
    wakeBtn.classList.add('hidden');
    wakeImage.classList.remove('hidden');
    introText.classList.remove('hidden');
    nextStep.classList.remove('hidden');

    requestAnimationFrame(() => {
        wakeImage.classList.add('visible');
    });
}

function goToStory() {
    const wakeScene = document.getElementById('wakeScene');
    const storyScene = document.getElementById('storyScene');

    // Cache la scene wake et passe a la suite
    wakeScene.classList.add('hidden');
    storyScene.classList.remove('hidden');
}

function goToStage1() {
    const overlay = document.getElementById('transitionOverlay');

    if (overlay) {
        overlay.classList.remove('hidden');
    }

    // Transition volontairement longue avant l'enigme 1
    setTimeout(() => {
        window.location.replace('./stage_1.html');
    }, 2000);
}



// Chronometre 
let debutchrono = 30*60 
const timerElement = document.getElementById('timer');

setInterval(() => {
    let minutes = parseInt(debutchrono / 60, 10);
    let seconds = parseInt(debutchrono % 60, 10);
    
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timerElement.innerText = `${minutes}:${seconds}`;
    debutchrono = debutchrono <= 0 ? 0 : debutchrono - 1;
}, 1000);

