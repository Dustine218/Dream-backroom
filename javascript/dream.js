alert("sommeil paradoxal..")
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

    // Cache la scene wake(la photo où il ouvre les yeux) et passe a la suite
    wakeScene.classList.add('hidden');
    storyScene.classList.remove('hidden');
}
