const zoomBox = document.getElementById('zoomBox');

if (zoomBox) {
    const img = zoomBox.querySelector('img');

    zoomBox.addEventListener('mousemove', (e) => {
        const rect = zoomBox.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        img.style.transformOrigin = `${x}% ${y}%`;
    });

    zoomBox.addEventListener('mouseleave', () => {
        img.style.transformOrigin = 'center center';
    });
}

const story1Card = document.getElementById('story1-card');

if (story1Card) {
    story1Card.addEventListener('click', () => {
        window.location.href = 'cases/case1.html';
    });
}