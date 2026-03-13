window.addEventListener('DOMContentLoaded', () => {
<<<<<<< Updated upstream
<<<<<<< Updated upstream
    // Parametres simples a modifier.
    const STAGE2_PASSWORD = 'Again';
=======
    // Modifie ces constantes facilement selon ton besoin.
    const STAGE2_PASSWORD = 'COMA';
    const SCRATCH_GAME_URL = 'https://scratch.mit.edu/';
>>>>>>> Stashed changes
=======
    // Modifie ces constantes facilement selon ton besoin.
    const STAGE2_PASSWORD = 'COMA';
    const SCRATCH_GAME_URL = 'https://scratch.mit.edu/';
>>>>>>> Stashed changes
    const PASSWORD_SUCCESS_URL = '';

    const introDialogueEl = document.getElementById('stage2IntroDialogue');
    const pcHotspotEl = document.getElementById('pcHotspot');
    const windowHotspotEl = document.getElementById('windowHotspot');
    const notesHotspotEl = document.getElementById('notesHotspot');

    const bgmEl = document.getElementById('bgmStage2');
<<<<<<< Updated upstream
<<<<<<< Updated upstream
=======
    const asystoleEl = document.getElementById('asystoleSfx');
>>>>>>> Stashed changes
=======
    const asystoleEl = document.getElementById('asystoleSfx');
>>>>>>> Stashed changes

    const loginOverlayEl = document.getElementById('stage2LoginOverlay');
    const closeLoginBtn = document.getElementById('closeStage2Login');
    const passwordInputEl = document.getElementById('stage2PasswordInput');
    const submitPasswordBtn = document.getElementById('submitStage2Password');
    const loginStatusEl = document.getElementById('stage2LoginStatus');

    const noteOverlayEl = document.getElementById('stage2NoteOverlay');
    const closeNoteBtn = document.getElementById('closeStage2Note');

<<<<<<< Updated upstream
<<<<<<< Updated upstream
=======
    const abandonOverlayEl = document.getElementById('stage2AbandonOverlay');

>>>>>>> Stashed changes
=======
    const abandonOverlayEl = document.getElementById('stage2AbandonOverlay');

>>>>>>> Stashed changes
    let bgmStarted = false;

    function startBgm() {
        if (bgmStarted || !bgmEl) {
            return;
        }

        bgmEl.volume = 0.16;
        bgmEl.play().then(() => {
            bgmStarted = true;
        }).catch(() => {
<<<<<<< Updated upstream
<<<<<<< Updated upstream
            // Peut etre bloque avant interaction utilisateur.
=======
            // Certains navigateurs exigent une interaction utilisateur.
>>>>>>> Stashed changes
=======
            // Certains navigateurs exigent une interaction utilisateur.
>>>>>>> Stashed changes
        });
    }

    function unlockHotspots() {
        pcHotspotEl.classList.remove('hidden');
        windowHotspotEl.classList.remove('hidden');
        notesHotspotEl.classList.remove('hidden');
    }

<<<<<<< Updated upstream
<<<<<<< Updated upstream
    function dismissIntro() {
        if (introDialogueEl.classList.contains('hidden')) {
            return;
        }

        introDialogueEl.classList.add('hidden');
    }

    function startIntro() {
        introDialogueEl.classList.remove('hidden');
        unlockHotspots();
        startBgm();
        document.addEventListener('click', dismissIntro, { once: true });
=======
=======
>>>>>>> Stashed changes
    function startIntro() {
        introDialogueEl.classList.remove('hidden');

        setTimeout(() => {
            introDialogueEl.classList.add('hidden');
            unlockHotspots();
            startBgm();
        }, 2200);
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
    }

    function showLoginOverlay() {
        loginOverlayEl.classList.remove('hidden');
        passwordInputEl.value = '';
        loginStatusEl.className = 'login-status hidden';
        passwordInputEl.focus();
    }

    function closeLoginOverlay() {
        loginOverlayEl.classList.add('hidden');
        passwordInputEl.value = '';
        loginStatusEl.className = 'login-status hidden';
    }

    function showLoginStatus(type, text) {
        loginStatusEl.textContent = text;
        loginStatusEl.className = `login-status ${type}`;

        if (type === 'error') {
            loginStatusEl.classList.add('shake');
            setTimeout(() => {
                loginStatusEl.className = 'login-status hidden';
            }, 500);
        }
    }

    function normalizePassword(value) {
        return value.trim().toUpperCase();
    }

    function submitPassword() {
        const given = normalizePassword(passwordInputEl.value);
        const expected = normalizePassword(STAGE2_PASSWORD);

        if (given === expected) {
            showLoginStatus('success', ' ACCES AUTORISE ');
            setTimeout(() => {
                closeLoginOverlay();
<<<<<<< Updated upstream
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
=======

>>>>>>> Stashed changes
                if (PASSWORD_SUCCESS_URL) {
                    window.location.href = PASSWORD_SUCCESS_URL;
                }
            }, 1000);
            return;
        }

        showLoginStatus('error', ' ERROR ');
    }

    function openNotesOverlay() {
        noteOverlayEl.classList.remove('hidden');
    }

    function closeNotesOverlay() {
        noteOverlayEl.classList.add('hidden');
    }

<<<<<<< Updated upstream
<<<<<<< Updated upstream
    function goToEasterEgg() {
        window.location.href = './easteregg.html';
    }

    pcHotspotEl.addEventListener('click', showLoginOverlay);
    windowHotspotEl.addEventListener('click', goToEasterEgg);
=======
=======
>>>>>>> Stashed changes
    function triggerAbandon() {
        abandonOverlayEl.classList.remove('hidden');

        if (bgmEl) {
            bgmEl.pause();
        }

        if (asystoleEl) {
            asystoleEl.currentTime = 0;
            asystoleEl.play().catch(() => {
                // Peut etre bloque sans interaction sonore autorisee.
            });
        }

        setTimeout(() => {
            window.location.href = SCRATCH_GAME_URL;
        }, 1200);
    }

    pcHotspotEl.addEventListener('click', showLoginOverlay);
    windowHotspotEl.addEventListener('click', triggerAbandon);
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
    notesHotspotEl.addEventListener('click', openNotesOverlay);

    closeLoginBtn.addEventListener('click', closeLoginOverlay);
    closeNoteBtn.addEventListener('click', closeNotesOverlay);

    submitPasswordBtn.addEventListener('click', submitPassword);
    passwordInputEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            submitPassword();
        }
    });

    loginOverlayEl.addEventListener('click', (event) => {
        if (event.target === loginOverlayEl) {
            closeLoginOverlay();
        }
    });

    noteOverlayEl.addEventListener('click', (event) => {
        if (event.target === noteOverlayEl) {
            closeNotesOverlay();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeLoginOverlay();
            closeNotesOverlay();
        }
    });

<<<<<<< Updated upstream
<<<<<<< Updated upstream
    // Fallback navigateur si le son est bloque.
=======
    // Fallback navigateur: si autoplay bloque le lancement apres intro.
>>>>>>> Stashed changes
=======
    // Fallback navigateur: si autoplay bloque le lancement apres intro.
>>>>>>> Stashed changes
    document.addEventListener('click', startBgm, { once: true });
    document.addEventListener('keydown', startBgm, { once: true });

    startIntro();
});
<<<<<<< Updated upstream
<<<<<<< Updated upstream

=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
