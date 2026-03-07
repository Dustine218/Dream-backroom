window.addEventListener('DOMContentLoaded', () => {
    // on va modif apres
    const STAGE2_PASSWORD = 'COMA';
    const SCRATCH_GAME_URL = 'https://scratch.mit.edu/';
    const PASSWORD_SUCCESS_URL = '';


    const introDialogueEl = document.getElementById('stage2IntroDialogue');
    const pcHotspotEl = document.getElementById('pcHotspot');
    const windowHotspotEl = document.getElementById('windowHotspot');
    const notesHotspotEl = document.getElementById('notesHotspot');

    const bgmEl = document.getElementById('bgmStage2');
    const asystoleEl = document.getElementById('asystoleSfx');

    const loginOverlayEl = document.getElementById('stage2LoginOverlay');
    const closeLoginBtn = document.getElementById('closeStage2Login');
    const passwordInputEl = document.getElementById('stage2PasswordInput');
    const submitPasswordBtn = document.getElementById('submitStage2Password');
    const loginStatusEl = document.getElementById('stage2LoginStatus');

    const noteOverlayEl = document.getElementById('stage2NoteOverlay');
    const closeNoteBtn = document.getElementById('closeStage2Note');

    const abandonOverlayEl = document.getElementById('stage2AbandonOverlay');

    let bgmStarted = false;

    function startBgm() {
        if (bgmStarted || !bgmEl) {
            return;
        }

        bgmEl.volume = 0.16;
        bgmEl.play().then(() => {
            bgmStarted = true;
        }).catch(() => {
        });
    }

    function unlockHotspots() {
        pcHotspotEl.classList.remove('hidden');
        windowHotspotEl.classList.remove('hidden');
        notesHotspotEl.classList.remove('hidden');
    }

    function startIntro() {
        introDialogueEl.classList.remove('hidden');

        setTimeout(() => {
            introDialogueEl.classList.add('hidden');
            unlockHotspots();
            startBgm();
        }, 2200);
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

    function triggerAbandon() {
        abandonOverlayEl.classList.remove('hidden');

        if (bgmEl) {
            bgmEl.pause();
        }

        if (asystoleEl) {
            asystoleEl.currentTime = 0;
            asystoleEl.play().catch(() => {
        
            });
        }

        setTimeout(() => {
            window.location.href = SCRATCH_GAME_URL;
        }, 1200);
    }

    pcHotspotEl.addEventListener('click', showLoginOverlay);
    windowHotspotEl.addEventListener('click', triggerAbandon);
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

    document.addEventListener('click', startBgm, { once: true });
    document.addEventListener('keydown', startBgm, { once: true });

    startIntro();
});
