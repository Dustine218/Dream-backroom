window.addEventListener('DOMContentLoaded', () => {
    const images = [
        { src: '../IMAGES/notice.jpg', alt: 'notice' },
        { src: '../IMAGES/help.png', alt: 'help' },
        { src: '../IMAGES/exit.jpg', alt: 'exit' },
        { src: '../IMAGES/login.jpg', alt: 'login' }
    ];

    const LOGIN_SOLVED_KEY = 'stage1_login_solved';
    const DOOR_HINT_TEXT = 'Je crois que la porte demande un code';

    let index = 1;
    let loginSolved = sessionStorage.getItem(LOGIN_SOLVED_KEY) === '1';
    let isTransitioning = false;
    let doorTypingTimer = null;
    let doorHideTimer = null;

    let debutchrono = 30 * 60;
    const timerElement = document.getElementById('timer');

    if (timerElement) {
        const updateTimer = () => {
            let minutes = Math.floor(debutchrono / 60);
            let seconds = debutchrono % 60;
            const m = minutes < 10 ? "0" + minutes : minutes;
            const s = seconds < 10 ? "0" + seconds : seconds;
            timerElement.innerText = `${m}:${s}`;
            debutchrono = debutchrono <= 0 ? 0 : debutchrono - 1;
        };

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    let stage1MusicStarted = false;
    const bgmStage1 = document.getElementById('bgmStage1');

    function startStage1Music() {
        if (stage1MusicStarted || !bgmStage1) {
            return;
        }

        bgmStage1.volume = 0.16;
        bgmStage1.play().then(() => {
            stage1MusicStarted = true;
        }).catch(() => {
<<<<<<< Updated upstream
<<<<<<< Updated upstream
            // Le navigateur peut bloquer avant interaction; on raiessaiera au prochain clic.
=======
            // Le navigateur peut bloquer avant interaction; on rï¿½essaiera au prochain clic.
>>>>>>> Stashed changes
=======
            // Le navigateur peut bloquer avant interaction; on rï¿½essaiera au prochain clic.
>>>>>>> Stashed changes
        });
    }

    const imageEl = document.getElementById('stage1Image');
    const prevImageBtn = document.getElementById('prevImage');
    const nextImageBtn = document.getElementById('nextImage');
    const hotspotEl = document.getElementById('interactiveHotspot');
    const drawerHotspotEl = document.getElementById('drawerHotspot');
    const helpTextEl = document.getElementById('helpOverlayText');
    const doorCodeHintEl = document.getElementById('doorCodeHint');
    const transitionEl = document.getElementById('imageTransition');

    const noticeOverlayEl = document.getElementById('noticeOverlay');
    const closeNoticeOverlayBtn = document.getElementById('closeNoticeOverlay');

    const loginOverlayEl = document.getElementById('loginOverlay');
    const closeLoginOverlayBtn = document.getElementById('closeLoginOverlay');
    const loginInputEl = document.getElementById('loginPassword');
    const submitLoginBtn = document.getElementById('submitLoginPassword');
    const loginStatusEl = document.getElementById('loginStatus');

    const drawerOverlayEl = document.getElementById('drawerOverlay');
    const closeDrawerOverlayBtn = document.getElementById('closeDrawerOverlay');
    const drawerImageEl = document.getElementById('drawerImage');

    const expectedPassword = 'COMA';

    function normalizePassword(value) {
        return value
            .replace(/[\u2019']/g, "'")
            .replace(/\u2026/g, '...')
            .replace(/\s+/g, ' ')
            .replace(/\s*([.,!?;:])/g, '$1')
            .trim()
            .toLowerCase();
    }

    function markLoginSolved() {
        loginSolved = true;
        sessionStorage.setItem(LOGIN_SOLVED_KEY, '1');
    }

    function closeNoticeOverlay() {
        noticeOverlayEl.classList.add('hidden');
    }

    function closeLoginOverlay() {
        loginOverlayEl.classList.add('hidden');
        loginInputEl.value = '';
        loginStatusEl.textContent = '';
        loginStatusEl.className = 'login-status hidden';
    }

    function closeDrawerOverlay() {
        drawerOverlayEl.classList.add('hidden');
    }

    function showStatus(type, text) {
        loginStatusEl.textContent = text;
        loginStatusEl.className = `login-status ${type}`;

        if (type === 'error') {
            loginStatusEl.classList.add('shake');
            setTimeout(() => {
                loginStatusEl.classList.remove('shake');
            }, 320);
        }
    }

    function clearDoorHintTimers() {
        if (doorTypingTimer) {
            clearInterval(doorTypingTimer);
            doorTypingTimer = null;
        }

        if (doorHideTimer) {
            clearTimeout(doorHideTimer);
            doorHideTimer = null;
        }
    }

    function hideDoorHint() {
        clearDoorHintTimers();
        doorCodeHintEl.classList.add('hidden');
    }

    function showDoorHint() {
        clearDoorHintTimers();

        doorCodeHintEl.textContent = '';
        doorCodeHintEl.classList.remove('hidden');

        let i = 0;
        doorTypingTimer = setInterval(() => {
            i += 1;
            doorCodeHintEl.textContent = DOOR_HINT_TEXT.slice(0, i);

            if (i >= DOOR_HINT_TEXT.length) {
                clearInterval(doorTypingTimer);
                doorTypingTimer = null;

                doorHideTimer = setTimeout(() => {
                    doorCodeHintEl.classList.add('hidden');
                }, 1000);
            }
        }, 28);
    }

    function renderImage() {
        const current = images[index];
        imageEl.src = current.src;
        imageEl.alt = current.alt;

        hotspotEl.classList.remove('notice', 'exit', 'login');
        hotspotEl.dataset.label = '';

        helpTextEl.classList.toggle('hidden', index !== 1);
        hideDoorHint();
        closeDrawerOverlay();
        drawerHotspotEl.classList.toggle('hidden', index !== 3);

        if (index === 0) {
            hotspotEl.classList.remove('hidden');
            hotspotEl.classList.add('notice');
            hotspotEl.dataset.label = 'notice???';
        } else if (index === 2) {
            hotspotEl.classList.remove('hidden');
            hotspotEl.classList.add('exit');
            hotspotEl.dataset.label = 'sortie???';
        } else if (index === 3 && !loginSolved) {
            hotspotEl.classList.remove('hidden');
            hotspotEl.classList.add('login');
            hotspotEl.dataset.label = 'mon pc???';
        } else {
            hotspotEl.classList.add('hidden');
        }

        closeNoticeOverlay();
        closeLoginOverlay();
    }

    function changeImageWithTransition(delta) {
        if (isTransitioning) {
            return;
        }

        isTransitioning = true;

        transitionEl.classList.remove('hidden');
        transitionEl.classList.add('active');

        setTimeout(() => {
            index = (index + delta + images.length) % images.length;
            renderImage();
        }, 500);

        setTimeout(() => {
            transitionEl.classList.remove('active');
            transitionEl.classList.add('hidden');
            isTransitioning = false;
        }, 1000);
    }

    prevImageBtn.addEventListener('click', () => {
        startStage1Music();
        changeImageWithTransition(-1);
    });

    nextImageBtn.addEventListener('click', () => {
        startStage1Music();
        changeImageWithTransition(1);
    });

    hotspotEl.addEventListener('click', () => {
        startStage1Music();
        if (index === 0) {
            noticeOverlayEl.classList.remove('hidden');
            return;
        }

        if (index === 2) {
            if (loginSolved) {
                window.location.href = './stage_2.html';
                return;
            }

            showDoorHint();
            return;
        }

        if (index === 3 && !loginSolved) {
            loginOverlayEl.classList.remove('hidden');
            loginInputEl.focus();
        }
    });

    drawerHotspotEl.addEventListener('click', () => {
        startStage1Music();
        if (index === 3) {
            drawerOverlayEl.classList.remove('hidden');
        }
    });

    closeNoticeOverlayBtn.addEventListener('click', closeNoticeOverlay);
    closeLoginOverlayBtn.addEventListener('click', closeLoginOverlay);
    closeDrawerOverlayBtn.addEventListener('click', closeDrawerOverlay);
    if (drawerImageEl) {
        drawerImageEl.addEventListener('click', closeDrawerOverlay);
    }

    noticeOverlayEl.addEventListener('click', (event) => {
        if (event.target === noticeOverlayEl) {
            closeNoticeOverlay();
        }
    });

    loginOverlayEl.addEventListener('click', (event) => {
        if (event.target === loginOverlayEl) {
            closeLoginOverlay();
        }
    });

    drawerOverlayEl.addEventListener('click', (event) => {
        if (event.target === drawerOverlayEl) {
            closeDrawerOverlay();
        }
    });

    function submitPassword() {
        const given = normalizePassword(loginInputEl.value);
        const expected = normalizePassword(expectedPassword);

        if (given === expected) {
            markLoginSolved();
            showStatus('success', ' ACCES AUTORISE ');
            setTimeout(() => {
                closeLoginOverlay();
                renderImage();
            }, 1200);
            return;
        }

        showStatus('error', ' ERROR ');
        setTimeout(() => {
            loginStatusEl.className = 'login-status hidden';
        }, 500);
    }

    submitLoginBtn.addEventListener('click', submitPassword);

    loginInputEl.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            submitPassword();
        }
    });

    document.addEventListener('keydown', (event) => {
        startStage1Music();
        if (event.key === 'Escape') {
            closeNoticeOverlay();
            closeLoginOverlay();
            closeDrawerOverlay();
        }
    });

    renderImage();
});




