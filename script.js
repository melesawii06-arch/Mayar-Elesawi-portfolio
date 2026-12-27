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
const canvas = document.getElementById("egyptCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrameId;

// Target points shaping Egypt (normalized coordinates)
const egyptCoordinates = [
    {x: 0.50, y: 0.15}, // Delta top
    {x: 0.35, y: 0.25}, // West coast
    {x: 0.20, y: 0.45}, // Western desert edge
    {x: 0.30, y: 0.60},
    {x: 0.25, y: 0.80},
    {x: 0.45, y: 0.85},
    {x: 0.60, y: 0.70}, // Southern border roughly
    {x: 0.75, y: 0.55}, // Red Sea coast
    {x: 0.60, y: 0.35}, // Sinai split
    {x: 0.55, y: 0.20}
];

function initParticles() {
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = width * 1.3;
    particles = [];

    for (let i = 0; i < 400; i++) {
        // Start randomly from off-screen edges
        const startFromLeft = Math.random() < 0.5;
        const startX = startFromLeft ? -20 : width + 20;
        const startY = Math.random() * height;

        // Target a random coordinate meant to form the map
        const targetCoord = egyptCoordinates[Math.floor(Math.random() * egyptCoordinates.length)];
        const targetX = width * targetCoord.x + (Math.random() - 0.5) * 40;
        const targetY = height * targetCoord.y + (Math.random() - 0.5) * 40;

        particles.push({
            x: startX,
            y: startY,
            targetX: targetX,
            targetY: targetY,
            vx: (targetX - startX) * 0.03, // Velocity to reach target smoothly
            vy: (targetY - startY) * 0.03,
            size: Math.random() * 2.5 + 0.8,
            alpha: Math.random() * 0.6 + 0.4
        });
    }
}

function drawMap() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        // Move towards target
        p.x += p.vx;
        p.y += p.vy;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(122, 21, 27, ${p.alpha})`; // Plum color
        ctx.fill();
    });

    animationFrameId = requestAnimationFrame(drawMap);
}

// Trigger smooth assembly on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            initParticles();
            if (!animationFrameId) drawMap();
        } else {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
    });
}, { threshold: 0.2 });

observer.observe(document.getElementById("about"));

window.addEventListener("resize", () => {
    initParticles();
});document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("egyptCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let isAnimated = false;

  const egyptCoordinates = [
    {x: 0.48, y: 0.12},
    {x: 0.35, y: 0.22},
    {x: 0.22, y: 0.45},
    {x: 0.28, y: 0.65},
    {x: 0.40, y: 0.82},
    {x: 0.58, y: 0.75},
    {x: 0.72, y: 0.55},
    {x: 0.60, y: 0.35},
    {x: 0.55, y: 0.18}
  ];

  function initParticles() {
    const width = canvas.width = canvas.parentElement.clientWidth;
    const height = canvas.height = width * 1.2;
    particles = [];

    const targetPoints = egyptCoordinates.map(coord => ({
      x: width * coord.x,
      y: height * coord.y
    }));

    for (let i = 0; i < 400; i++) {
      const startFromLeft = Math.random() < 0.5;
      const startX = startFromLeft ? -50 : width + 50;
      const startY = Math.random() * height;

      const target = targetPoints[Math.floor(Math.random() * targetPoints.length)];
      const targetX = target.x + (Math.random() - 0.5) * 30;
      const targetY = target.y + (Math.random() - 0.5) * 30;

      particles.push({
        x: startX,
        y: startY,
        targetX: targetX,
        targetY: targetY,
        vx: (targetX - startX) * 0.04,
        vy: (targetY - startY) * 0.04,
        size: Math.random() * 2 + 0.8,
        alpha: Math.random() * 0.6 + 0.4
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(122, 21, 27, ${p.alpha})`; // Plum color (#7a151b)
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !isAnimated) {
        isAnimated = true;
        initParticles();
        render();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(document.getElementById("about"));

  window.addEventListener("resize", () => {
    initParticles();
  });
});