window.addEventListener('DOMContentLoaded', () => {
    const images = [
        { src: '../IMAGES/notice.jpg', alt: 'notice' },
        { src: '../IMAGES/help.png', alt: 'help' },
        { src: '../IMAGES/exit.jpg', alt: 'exit' },
        { src: '../IMAGES/login.jpg', alt: 'login' }
    ];

    let index = 0;

    const imageEl = document.getElementById('stage1Image');
    const prevImageBtn = document.getElementById('prevImage');
    const nextImageBtn = document.getElementById('nextImage');

    function renderImage() {
        const current = images[index];
        imageEl.src = current.src;
        imageEl.alt = current.alt;
    }

    prevImageBtn.addEventListener('click', () => {
        index = (index - 1 + images.length) % images.length;
        renderImage();
    });

    nextImageBtn.addEventListener('click', () => {
        index = (index + 1) % images.length;
        renderImage();
    });

    renderImage();
});
