const hero = document.getElementById("hero");
if (hero) {
    hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hero.style.setProperty("--mx", `${x}px`);
        hero.style.setProperty("--my", `${y}px`);
        hero.style.setProperty("--spotlight-opacity", "1");
    });

    hero.addEventListener("mouseleave", () => {
        hero.style.setProperty("--spotlight-opacity", "0");
    });
}// إضافة إعدادات الأنيميشن الخاص بالخريطة
const canvas = document.getElementById("egyptCanvas");
const ctx = canvas.getContext("2d");

// تحديد حدود خريطة مصر الأساسية (إحداثيات تقريبية)
const borderPoints = [
    [0.2, 0.1], [0.5, 0.1], [0.65, 0.05], [0.8, 0.15],
    [0.85, 0.3], [0.75, 0.5], [0.85, 0.7], [0.7, 0.95],
    [0.3, 0.95], [0.2, 0.7], [0.15, 0.4]
];

let particles = [];

function initMapParticles() {
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = width * 1.2;
    particles = [];

    // إنشاء الجسيمات
    for (let i = 0; i < 600; i++) {
        // توزيع عشوائي داخل مساحة الخريطة
        const x = width * (0.2 + Math.random() * 0.65);
        const y = height * (0.1 + Math.random() * 0.75);
        
        particles.push({
            x: x + (Math.random() - 0.5) * 100, // بداية متناثرة
            y: y + (Math.random() - 0.5) * 100,
            targetX: x,
            targetY: y,
            size: Math.random() * 2 + 1,
            alpha: Math.random() * 0.7 + 0.3
        });
    }
}

function animateMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // حركة انسيابية نحو التجمع
        p.x += (p.targetX - p.x) * 0.05;
        p.y += (p.targetY - p.y) * 0.05;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(122, 21, 27, ${p.alpha})`; // الأحمر الغامق
        ctx.fill();
    });

    requestAnimationFrame(animateMap);
}

window.addEventListener("resize", initMapParticles);
initMapParticles();
animateMap();