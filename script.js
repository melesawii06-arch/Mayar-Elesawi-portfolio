// Particle Map Animation
const canvas = document.getElementById('egypt-map-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const numParticles = 600;

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', initCanvas);
initCanvas();

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.baseSpeedX = Math.random() * 0.4 - 0.2;
        this.baseSpeedY = Math.random() * 0.4 - 0.2;
        this.speedX = this.baseSpeedX;
        this.speedY = this.baseSpeedY;
        this.color = '#8A152E'; // Plum Red
        this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Subtle geographic glow
    const gradient = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.5, 50,
        canvas.width * 0.3, canvas.height * 0.5, 300
    );
    gradient.addColorStop(0, 'rgba(138, 21, 46, 0.3)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
        p.update();
        p.draw();
    });

    requestAnimationFrame(animate);
}

animate();