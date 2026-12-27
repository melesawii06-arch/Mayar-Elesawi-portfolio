// Track mouse movement to update the torch position
const visualContainer = document.querySelector('.visual-container');

visualContainer.addEventListener('mousemove', (e) => {
    const rect = visualContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    visualContainer.style.setProperty('--mouse-x', `${x}px`);
    visualContainer.style.setProperty('--mouse-y', `${y}px`);
});

// Reset torch light to center when mouse leaves
visualContainer.addEventListener('mouseleave', () => {
    visualContainer.style.setProperty('--mouse-x', '50%');
    visualContainer.style.setProperty('--mouse-y', '50%');
});