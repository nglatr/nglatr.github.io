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

  const FOLLOW_SPEED = 0.45;

  let orbEl = null;
  let hasMoved = false;
  let rafId = null;
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  function ensureOrb() {
    let el = document.getElementById("follow");
    if (!el) {
      el = document.createElement("div");
      el.id = "follow";
      el.setAttribute("aria-hidden", "true");
      document.body.prepend(el);
    }

    let inner = el.querySelector("#follow-orb");
    if (!inner) {
      inner = document.createElement("div");
      inner.id = "follow-orb";
      el.appendChild(inner);
    }

    el.classList.remove(
      "one", "two", "three", "four", "five",
      "six", "seven", "eight", "nine", "ten"
    );
    el.classList.add(cls);
    orbEl = el;
    return el;
  }

  function applyGlow() {
    document.querySelectorAll(".shadow").forEach((node) => {
      node.style.textShadow = textShadow;
    });
  }

  function tick() {
    if (!orbEl || !orbEl.isConnected) {
      rafId = null;
      return;
    }
    currentX += (targetX - currentX) * FOLLOW_SPEED;
    currentY += (targetY - currentY) * FOLLOW_SPEED;
    orbEl.style.transform = `translate3d(${Math.round(currentX)}px, ${Math.round(currentY)}px, 0) translate(-50%, -50%)`;
    rafId = requestAnimationFrame(tick);
  }

  function startLoop() {
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function initPage() {
    ensureOrb();
    applyGlow();
    startLoop();
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        if (!hasMoved) {
          currentX = targetX;
          currentY = targetY;
          hasMoved = true;
        }
        startLoop();
      },
      { passive: true }
    );
    initPage();
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(initPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  }
})();