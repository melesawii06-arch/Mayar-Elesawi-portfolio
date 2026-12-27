document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("egyptCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationFrameId;
    let isAnimated = false;

    // Egypt map contour coordinates
    const egyptCoordinates = [
        {x: 0.50, y: 0.12}, // Delta
        {x: 0.38, y: 0.22}, // North West Coast
        {x: 0.22, y: 0.40}, // Far West
        {x: 0.25, y: 0.60}, // Western Desert
        {x: 0.35, y: 0.80}, // South West Border
        {x: 0.50, y: 0.85}, // Aswan / Southern Border
        {x: 0.62, y: 0.75}, // Lower Red Sea
        {x: 0.75, y: 0.55}, // Red Sea Coast
        {x: 0.60, y: 0.35}, // Suez & Aqaba Gulfs
        {x: 0.55, y: 0.15}  // Sinai
    ];

    function initParticles() {
        const width = canvas.width = canvas.parentElement.clientWidth;
        const height = canvas.height = width * 1.2;
        particles = [];

        for (let i = 0; i < 500; i++) {
            // Random initial placement of particles
            const startX = Math.random() * width;
            const startY = Math.random() * height;

            // Pick a random target coordinate from Egypt's shape
            const targetCoord = egyptCoordinates[Math.floor(Math.random() * egyptCoordinates.length)];
            const targetX = width * targetCoord.x + (Math.random() - 0.5) * 30;
            const targetY = height * targetCoord.y + (Math.random() - 0.5) * 30;

            particles.push({
                x: startX,
                y: startY,
                targetX: targetX,
                targetY: targetY,
                size: Math.random() * 2.2 + 0.8,
                alpha: Math.random() * 0.5 + 0.5
            });
        }
    }

    function render() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let completed = 0;
        particles.forEach(p => {
            // Smooth linear interpolation towards target
            p.x += (p.targetX - p.x) * 0.04;
            p.y += (p.targetY - p.y) * 0.04;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(122, 21, 27, ${p.alpha})`; // Plum color
            ctx.fill();

            // Check if the particle has reached its target
            if (Math.abs(p.targetX - p.x) < 0.5 && Math.abs(p.targetY - p.y) < 0.5) {
                completed++;
            }
        });

        // Continue animation until the map shape is formed
        if (completed < particles.length * 0.9) {
            animationFrameId = requestAnimationFrame(render);
        }
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !isAnimated) {
                isAnimated = true;
                initParticles();
                render();
            }
        });
    }, { threshold: 0.2 });

    const aboutSection = document.getElementById("about");
    if (aboutSection) {
        observer.observe(aboutSection);
    }

    window.addEventListener("resize", () => {
        if(canvas.parentElement) {
            initParticles();
        }
    });
});