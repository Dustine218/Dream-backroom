window.addEventListener('DOMContentLoaded', () => {
    // Parametres faciles a modifier.
    const SCRATCH_GAME_URL = 'https://scratch.mit.edu/';
    const STEP_ONE_IMAGE = '../IMAGES/stepone.jpg';
    const STEP_TWO_IMAGE = '../IMAGES/steptwo.jpg';
    const DEATH_REDIRECT_DELAY_MS = 1500;
    const TARGET_VIDEO_DURATION_SECONDS = 2.5;

    const imageEl = document.getElementById('easterEggImage');
    const actionBtn = document.getElementById('easterActionBtn');
    const deathOverlayEl = document.getElementById('deathOverlay');
    const jumpVideoOverlayEl = document.getElementById('jumpVideoOverlay');
    const jumpVideoEl = document.getElementById('jumpVideo');
    const glitchSfxEl = document.getElementById('glitchSfx');

    let step = 1;

    function goToStepTwo() {
        step = 2;
        imageEl.src = STEP_TWO_IMAGE;
        imageEl.alt = 'easter egg etape 2';
        actionBtn.textContent = 'Sauter';
    }

    function showDeathAndJump() {
        deathOverlayEl.classList.remove('hidden');

        setTimeout(() => {
            window.location.href = SCRATCH_GAME_URL;
        }, DEATH_REDIRECT_DELAY_MS);
    }

    function requestVideoFullscreen() {
        const target = jumpVideoOverlayEl;
        if (!target) {
            return Promise.resolve();
        }

        if (target.requestFullscreen) {
            return target.requestFullscreen().catch(() => {});
        }

        if (target.webkitRequestFullscreen) {
            return target.webkitRequestFullscreen();
        }

        return Promise.resolve();
    }

    function stopGlitchSfx() {
        if (!glitchSfxEl) {
            return;
        }

        glitchSfxEl.pause();
        glitchSfxEl.currentTime = 0;
    }

    function playGlitchSfx() {
        if (!glitchSfxEl) {
            return;
        }

        glitchSfxEl.loop = true;
        glitchSfxEl.currentTime = 0;
        glitchSfxEl.play().catch(() => {
            // Ignore si bloque par le navigateur.
        });
    }

        function playJumpVideoThenDeath() {
        if (!jumpVideoEl || !jumpVideoOverlayEl) {
            showDeathAndJump();
            return;
        }

        actionBtn.disabled = true;
        jumpVideoOverlayEl.classList.remove('hidden');

        jumpVideoEl.pause();
        jumpVideoEl.currentTime = 0;
        jumpVideoEl.muted = true;

        const finishSequence = () => {
            stopGlitchSfx();
            jumpVideoOverlayEl.classList.add('hidden');
            showDeathAndJump();
        };

        jumpVideoEl.onended = finishSequence;
        jumpVideoEl.onerror = finishSequence;

        jumpVideoEl.onloadedmetadata = () => {
            const baseDuration = Number.isFinite(jumpVideoEl.duration) ? jumpVideoEl.duration : 0;
            const computedRate = baseDuration > 0 ? (baseDuration / TARGET_VIDEO_DURATION_SECONDS) : 5;
            jumpVideoEl.playbackRate = Math.min(16, Math.max(1, computedRate));
        };

        jumpVideoEl.load();

        requestVideoFullscreen().finally(() => {
            playGlitchSfx();
            jumpVideoEl.play().catch(() => {
                finishSequence();
            });
        });
    }
    actionBtn.addEventListener('click', () => {
        if (step === 1) {
            goToStepTwo();
            return;
        }

        playJumpVideoThenDeath();
    });

    // Reset explicite de l'etape 1 au chargement.
    imageEl.src = STEP_ONE_IMAGE;
    imageEl.alt = 'easter egg etape 1';
    actionBtn.textContent = 'Avancer';
});



