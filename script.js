const spotlight = document.querySelector('.spotlight');

window.addEventListener('mousemove', (e) => {
    spotlight.style.left = `${e.clientX}px`;
    spotlight.style.top = `${e.clientY}px`;
});window.addEventListener("scroll", () => {
  const y = window.scrollY;
  const statue = document.querySelector(".statue-img");
  const drawing = document.querySelector(".statue-drawing-img");

  if (statue) {
    statue.style.transform = `translateY(${y * 0.08}px)`;
  }
  if (drawing) {
    drawing.style.transform = `translateX(10%) translateY(${y * 0.15}px)`;
  }
});

// Cursor Spotlight Effect
const hero = document.querySelector(".hero");
if (hero) {
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    hero.style.setProperty("--mx", `${x}%`);
    hero.style.setProperty("--my", `${y}%`);
  });
}