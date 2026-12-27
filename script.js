// Cursor Spotlight Tracking
const hero = document.querySelector(".hero");
const spotlight = document.querySelector(".hero-spotlight");

if (hero && spotlight) {
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    hero.style.setProperty("--mx", `${x}%`);
    hero.style.setProperty("--my", `${y}%`);
  });

  // Optional: Reset center light when mouse leaves
  hero.addEventListener("mouseleave", () => {
    hero.style.setProperty("--mx", `50%`);
    hero.style.setProperty("--my", `50%`);
  });
}