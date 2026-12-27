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
});document.addEventListener("DOMContentLoaded", () => {
    
    const canvas = document.getElementById('egyptCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    
    let animationFrameId;
    let isAnimated = false;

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

        {x: 0.55, y: 0.15} // Sinai
        {x: 0.55, y: 0.15}  // Sinai
    ];

    // مسار نهر النيل والدلتا
    const nileCoordinates = [
        {x: 0.50, y: 0.12},
        {x: 0.50, y: 0.25},
        {x: 0.51, y: 0.40},
        {x: 0.53, y: 0.55},
        {x: 0.52, y: 0.70},
        {x: 0.50, y: 0.85}
    ];

    // إعداد حجم الكانفاس
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // كلاس الصوت (Web Audio API) لنغمة هادئة ومحيطية عند اكتمال الخريطة
    let audioCtx = null;
    function playChimeSound() {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const notes = [523.25, 659.25, 783.99, 1046.50]; // نغمات متناغمة (C5, E5, G5, C6)
            notes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.15);

                gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.15);
                gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + i * 0.15 + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.15 + 1.2);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(audioCtx.currentTime + i * 0.15);
                osc.stop(audioCtx.currentTime + i * 0.15 + 1.3);
            });
        } catch (e) {
            console.log("Audio play prevented by browser policy until user interaction.");
        }
    }

    // توليد النقاط (Particles) على امتداد حدود مصر ونهر النيل
    function createParticles() {
        particles = [];
        const addLineParticles = (coords, countPerSegment, color) => {
            for (let i = 0; i < coords.length - 1; i++) {
                const start = coords[i];
                const end = coords[i + 1];
                for (let j = 0; j < countPerSegment; j++) {
                    const t = j / countPerSegment;
                    const targetX = (start.x + (end.x - start.x) * t) * canvas.width;
                    const targetY = (start.y + (end.y - start.y) * t) * canvas.height;
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        targetX: targetX,
                        targetY: targetY,
                        color: color,
                        size: Math.random() * 2 + 1.5,
                        speed: 0.03 + Math.random() * 0.04
                    });
                }
            }
        };

        // حدود مصر
        addLineParticles([...egyptCoordinates, egyptCoordinates[0]], 18, '#2b2b2b');
        // مسار النيل
        addLineParticles(nileCoordinates, 15, '#1d4ed8');
    }

    createParticles();

    // تحريك النقاط نحو شكل الخريطة
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let allSettled = true;
        particles.forEach(p => {
            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;
            p.x += dx * p.speed;
            p.y += dy * p.speed;

            if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                allSettled = false;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
        });

        animationFrameId = requestAnimationFrame(animate);
    }

    // تشغيل الأنيميشن والصوت عند التمرير (Scroll) أو أول نقرة
    function triggerAnimation() {
        if (!isAnimated) {
            isAnimated = true;
            playChimeSound();
            animate();
        }
    }

    window.addEventListener('scroll', triggerAnimation, { once: true });
    window.addEventListener('click', triggerAnimation, { once: true });
});