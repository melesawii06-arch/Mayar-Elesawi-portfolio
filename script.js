document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById('egyptCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let isAnimated = false;

    // إحداثيات الخريطة
    const egyptCoordinates = [
        {x: 0.50, y: 0.12}, {x: 0.38, y: 0.22},
        {x: 0.22, y: 0.40}, {x: 0.25, y: 0.60},
        {x: 0.35, y: 0.80}, {x: 0.50, y: 0.85},
        {x: 0.62, y: 0.75}, {x: 0.75, y: 0.55},
        {x: 0.60, y: 0.35}, {x: 0.55, y: 0.15}
    ];

    const nileCoordinates = [
        {x: 0.50, y: 0.12}, {x: 0.50, y: 0.25},
        {x: 0.51, y: 0.40}, {x: 0.53, y: 0.55},
        {x: 0.52, y: 0.70}, {x: 0.50, y: 0.85}
    ];

    function resizeCanvas() {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.clientWidth * 1.3;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // تشغيل نغمة عند ظهور الخريطة
    let audioCtx = null;
    function playMelody() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.2);

                gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.2);
                gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + i * 0.2 + 0.1);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.2 + 1.5);

                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(audioCtx.currentTime + i * 0.2);
                osc.stop(audioCtx.currentTime + i * 0.2 + 1.6);
            });
        } catch (e) {}
    }

    function createParticles() {
        particles = [];
        const addLine = (coords, color, count) => {
            for (let i = 0; i < coords.length - 1; i++) {
                const start = coords[i];
                const end = coords[i+1];
                for (let j = 0; j < count; j++) {
                    const t = j / count;
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        targetX: (start.x + (end.x - start.x) * t) * canvas.width,
                        targetY: (start.y + (end.y - start.y) * t) * canvas.height,
                        size: Math.random() * 2 + 1,
                        color: color,
                        speed: 0.03 + Math.random() * 0.02
                    });
                }
            }
        };

        addLine(egyptCoordinates.concat(egyptCoordinates[0]), '#7a151b', 16);
        addLine(nileCoordinates, '#5c1d24', 12);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }

    createParticles();

    // تشغيل الأنيميشن عند الوصول للـ About
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !isAnimated) {
            isAnimated = true;
            playMelody();
            animate();
        }
    }, { threshold: 0.2 });

    observer.observe(document.getElementById('about'));
});