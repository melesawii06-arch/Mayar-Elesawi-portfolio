const visualContainer = document.querySelector('.visual-container');
const layers = document.querySelectorAll('.layer-drawing, .layer-statue');

// تتبع حركة الماوس وتحديث الإضاءة
visualContainer.addEventListener('mousemove', (e) => {
    const rect = visualContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    visualContainer.style.setProperty('--mouse-x', `${x}px`);
    visualContainer.style.setProperty('--mouse-y', `${y}px`);

    // إظهار الطبقات عند الاقتراب بالماوس
    layers.forEach(layer => layer.style.opacity = '1');
});

// إخفاء الطبقات عند خروج الماوس
visualContainer.addEventListener('mouseleave', () => {
    layers.forEach(layer => layer.style.opacity = '0');
});