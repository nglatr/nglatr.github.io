(() => {
  if (window.__followOrbInitialized) return;
  window.__followOrbInitialized = true;

  const palettes = [
    ["one", "#9198e5"],
    ["two", "#f64f59"],
    ["three", "#ef8e38"],
    ["four", "#6be585"],
    ["five", "#FF0080"],
    ["six", "#0575E6"],
    ["seven", "#ACB6E5"],
    ["eight", "#C779D0"],
    ["nine", "#799F0C"],
    ["ten", "#0b3866"],
  ];

  const [cls, glow] = palettes[Math.floor(Math.random() * palettes.length)];
  const radii = [5, 8, 10, 15, 20, 25, 30];
  const textShadow = radii.map((r) => `0 0 ${r}px ${glow}`).join(", ");

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let rafId = null;

  function ensureOrb() {
    let el = document.getElementById("follow");
    if (!el) {
      el = document.createElement("div");
      el.id = "follow";
      el.setAttribute("aria-hidden", "true");
      document.body.appendChild(el);
    }
    el.classList.add(cls);
    return el;
  }

  function applyGlow() {
    document.querySelectorAll(".shadow").forEach((node) => {
      node.style.textShadow = textShadow;
    });
  }

  function tick() {
    const el = ensureOrb();
    currentX += (targetX - currentX) * 0.18;
    currentY += (targetY - currentY) * 0.18;
    const half = el.offsetWidth / 2;
    el.style.transform = `translate3d(${currentX - half}px, ${currentY - half}px, 0)`;
    rafId = requestAnimationFrame(tick);
  }

  function initPage() {
    ensureOrb();
    applyGlow();
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener(
      "mousemove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
      },
      { passive: true }
    );
    rafId = requestAnimationFrame(tick);
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(initPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  } else {
    initPage();
  }
})();