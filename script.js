const visualContainer = document.querySelector('.visual-container');
const layers = document.querySelectorAll('.layer-drawing, .layer-statue');

visualContainer.addEventListener('mousemove', (e) => {
    const rect = visualContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    visualContainer.style.setProperty('--mouse-x', `${x}px`);
    visualContainer.style.setProperty('--mouse-y', `${y}px`);
});

// إطفاء الضوء عند خروج الماوس
visualContainer.addEventListener('mouseleave', () => {
    visualContainer.style.setProperty('--mouse-x', '-500px');
    visualContainer.style.setProperty('--mouse-y', '-500px');
});