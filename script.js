document.addEventListener("DOMContentLoaded", () => {
    // 1. تحريك كشاف الضوء (Spotlight) في Hero
    const spotlight = document.querySelector('.spotlight');
    if (spotlight) {
        window.addEventListener('mousemove', (e) => {
            spotlight.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        });
    }

    // 2. إعداد الكانفاس والأنيميشن للخريطة
    const canvas = document.getElementById('egyptCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let isAnimated = false;

    // إحداثيات حدود مصر ونهر النيل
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
        if(canvas.parentElement) {
            canvas.width = canvas.parentElement.clientWidth;
            canvas.height = canvas.parentElement.clientHeight;
        }
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // تشغيل نغمة هادئة ومدمجة عبر Web Audio API
    let audioCtx = null;
    function playMelody() {
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === 'suspended') audioCtx.resume();

            // نغمات متناغمة لطيفة
            const notes = [523.25, 659.25, 783.99, 1046.50];
            notes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.2);

                gain.gain.setValueAtTime(0, audioCtx.currentTime + i * 0.2);
                gain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + i * 0.2 + 0.1);
                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.2 + 1.8);

                osc.connect(gain);
                gain.connect(audioCtx.destination);

                osc.start(audioCtx.currentTime + i * 0.2);
                osc.stop(audioCtx.currentTime + i * 0.2 + 2.0);
            });
        } catch (e) {
            console.log("Audio waiting for user interaction");
        }
    }

    function createParticles() {
        particles = [];
        const addLine = (coords, color, density) => {
            for (let i = 0; i < coords.length - 1; i++) {
                const start = coords[i];
                const end = coords[i+1];
                for (let j = 0; j < density; j++) {
                    const t = j / density;
                    const tx = (start.x + (end.x - start.x) * t) * canvas.width;
                    const ty = (start.y + (end.y - start.y) * t) * canvas.height;
                    particles.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        targetX: tx,
                        targetY: ty,
                        size: Math.random() * 2 + 1,
                        color: color,
                        speed: 0.03 + Math.random() * 0.02
                    });
                }
            }
        };

        // رسم حدود مصر بلون Plum
        addLine(egyptCoordinates.concat(egyptCoordinates[0]), '#7A151B', 16);
        // رسم النيل
        addLine(nileCoordinates, '#7A151B', 12);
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
    }, { threshold: 0.15 });

    observer.observe(document.getElementById('about'));
});// التفاعل مع السكرول لتحريك الرفوف
const wrapper = document.querySelector('.work-stage--shelf-wrapper');
const track = document.getElementById('track');

window.addEventListener('scroll', () => {
    const rect = wrapper.getBoundingClientRect();
    const progress = -rect.top / (wrapper.offsetHeight - window.innerHeight);
    const clamped = Math.max(0, Math.min(1, progress));
    
    const maxScroll = track.scrollWidth - window.innerWidth;
    track.style.transform = `translateX(${-clamped * maxScroll}px)`;
});

// فتح المشروع عند الضغط
function openProject(title, source, type) {
    document.getElementById('modalTitle').innerText = title;
    const body = document.getElementById('modalBody');
    body.innerHTML = ''; 
    
    if (type === 'image') {
        const img = document.createElement('img');
        img.src = source;
        img.style.maxWidth = '100% ';
        body.appendChild(img);
    } else if (type === 'video') {
        const vid = document.createElement('video');
        vid.src = source;
        vid.controls = true;
        vid.autoplay = true;
        vid.style.maxWidth = '100%';
        body.appendChild(vid);
    }
    
    document.getElementById('projectModal').classList.add('active');
}

// إغلاق العرض
function closeProject() {
    document.getElementById('projectModal').classList.remove('active');
    const activeVideo = document.querySelector('#modalBody video');
    if (activeVideo) activeVideo.pause();
}// Ambient melody for About section
function playAboutMelody() {
    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        // Soft harmonic chord frequencies (C E G C)
        const notes = [261.63, 329.63, 392.00, 523.25];

        notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.frequency.value = freq;
            osc.type = 'sine';

            gain.gain.setValueAtTime(0.05, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(ctx.currentTime + idx * 0.4);
            osc.stop(ctx.currentTime + idx * 0.4 + 2.5);
        });
    } catch (e) {
        console.log("Audio not allowed yet");
    }
}

// Trigger on About section scroll
const aboutSection = document.getElementById('about');
if (aboutSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                playAboutMelody();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(aboutSection);
}