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
}