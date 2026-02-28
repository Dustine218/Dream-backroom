function bindStageNav(options) {
    const prevBtn = document.getElementById('prevStage');
    const nextBtn = document.getElementById('nextStage');

    if (prevBtn && options.prev) {
        prevBtn.addEventListener('click', () => {
            window.location.href = options.prev;
        });
    }

    if (nextBtn && options.next) {
        nextBtn.addEventListener('click', () => {
            window.location.href = options.next;
        });
    }
}

/**
 * Sets up a global help button/overlay.  The caller should provide the
 * text that will be displayed when the user clicks the question‑mark icon.
 *
 * @param {string} text help message to show
 */
function setupHelp(text) {
    const helpBtn = document.querySelector('.help-button');
    const overlay = document.getElementById('helpOverlay');
    const closeBtn = overlay && overlay.querySelector('.help-overlay-close');
    const helpTextEl = document.getElementById('helpText');

    if (!helpBtn || !overlay || !closeBtn || !helpTextEl) {
        return;
    }

    helpBtn.addEventListener('click', () => {
        helpTextEl.textContent = text || helpTextEl.textContent;
        overlay.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('active');
    });

    // clicking outside the dialog closes it as well
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
        }
    });
}

