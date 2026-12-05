/* ========================
   HAMBURGER MENU TOGGLE
=========================== */
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (menu && icon) {
    menu.classList.toggle("open");
    icon.classList.toggle("open");
  }
}

/* ========================
   THEME TOGGLE
=========================== */
const themeIcons = document.querySelectorAll("#theme-icon, #theme-icon-mobile");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  themeIcons.forEach(icon => icon.src = "./assets/light-mode.png");
} else {
  document.documentElement.setAttribute("data-theme", "light");
  themeIcons.forEach(icon => icon.src = "./assets/night-mode.png");
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcons.forEach(icon => icon.src = "./assets/night-mode.png");
    localStorage.setItem("theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcons.forEach(icon => icon.src = "./assets/light-mode.png");
    localStorage.setItem("theme", "dark");
  }
}

/* ========================
   TYPING EFFECT
=========================== */
const textElement = document.querySelector(".typing-name");
const names = ["Mihika Raut", "मिहिका राऊत"];
let nameIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeName() {
  if (!textElement) return;
  const currentName = names[nameIndex];
  if (isDeleting) {
    textElement.textContent = currentName.substring(0, charIndex - 1);
    charIndex--;
  } else {
    textElement.textContent = currentName.substring(0, charIndex + 1);
    charIndex++;
  }
  
  let typeSpeed = isDeleting ? 90 : 180;
  
  if (!isDeleting && charIndex === currentName.length) {
    typeSpeed = 2200; 
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    nameIndex = (nameIndex + 1) % names.length;
    typeSpeed = 450;
  }
  setTimeout(typeName, typeSpeed);
}

/* ========================
   SCROLL REVEAL
=========================== */
function reveal() {
  var reveals = document.querySelectorAll('.reveal');
  for (var i = 0; i < reveals.length; i++) {
    var windowheight = window.innerHeight;
    var revealtop = reveals[i].getBoundingClientRect().top;
    var revealpoint = 80;
    if (revealtop < windowheight - revealpoint) {
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  typeName();
  reveal();
});

window.addEventListener('scroll', reveal);

/* ========================
   PRECISION DOT + TRAILING RING CURSOR
=========================== */
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorRing = document.querySelector("[data-cursor-ring]");

let pointerX = -500;
let pointerY = -500;
let ringX = -500;
let ringY = -500;
let cursorVisible = false;

window.addEventListener("mousemove", (e) => {
  pointerX = e.clientX;
  pointerY = e.clientY;

  if (!cursorVisible) {
    cursorVisible = true;
    ringX = pointerX;
    ringY = pointerY;
    if (cursorDot) cursorDot.style.opacity = "1";
    if (cursorRing) cursorRing.style.opacity = "1";
  }

  if (cursorDot) {
    cursorDot.style.left = `${pointerX}px`;
    cursorDot.style.top = `${pointerY}px`;
  }

  spawnGridRipple(pointerX, pointerY);
});

document.addEventListener("mouseleave", () => {
  cursorVisible = false;
  if (cursorDot) cursorDot.style.opacity = "0";
  if (cursorRing) cursorRing.style.opacity = "0";
});

function animateCursorRing() {
  if (cursorRing && cursorVisible) {
    ringX += (pointerX - ringX) * 0.16;
    ringY += (pointerY - ringY) * 0.16;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
  }
  requestAnimationFrame(animateCursorRing);
}
requestAnimationFrame(animateCursorRing);

const interactiveElements = document.querySelectorAll(
  "a, button, .icon, .theme-btn-container, .menu-links li, .contact-item"
);

interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    if (cursorDot) cursorDot.classList.add("cursor-hover");
    if (cursorRing) cursorRing.classList.add("cursor-hover");
  });

  el.addEventListener("mouseleave", () => {
    if (cursorDot) cursorDot.classList.remove("cursor-hover");
    if (cursorRing) cursorRing.classList.remove("cursor-hover");
  });
});

/* ========================
   MINIMAL WATER-RIPPLE GRID CANVAS
=========================== */
const canvas = document.getElementById("ripple-grid");
const ctx = canvas ? canvas.getContext("2d") : null;

const GRID_SIZE = 44;
const RIPPLES = [];
let lastDropX = -999;
let lastDropY = -999;
let lastDropTime = 0;

function resizeGridCanvas() {
  if (!canvas || !ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeGridCanvas);
resizeGridCanvas();

function spawnGridRipple(x, y) {
  const now = performance.now();
  const dist = Math.hypot(x - lastDropX, y - lastDropY);
  if (dist < 48 || now - lastDropTime < 90) return;

  lastDropX = x;
  lastDropY = y;
  lastDropTime = now;

  RIPPLES.push({
    x,
    y,
    radius: 0,
    maxRadius: 210,
    speed: 1.85,
    strength: 3.2
  });

  if (RIPPLES.length > 6) {
    RIPPLES.shift();
  }
}

function getDisplacedPoint(px, py) {
  let dx = 0;
  let dy = 0;
  let glow = 0;

  for (let i = 0; i < RIPPLES.length; i++) {
    const r = RIPPLES[i];
    const distX = px - r.x;
    const distY = py - r.y;
    const dist = Math.hypot(distX, distY);
    const bandWidth = 42;
    const delta = Math.abs(dist - r.radius);

    if (delta < bandWidth && dist > 0.1) {
      const life = 1 - r.radius / r.maxRadius;
      const wave = Math.cos((delta / bandWidth) * (Math.PI / 2));
      const factor = wave * life;
      const push = factor * r.strength;

      dx += (distX / dist) * push;
      dy += (distY / dist) * push;
      if (factor > glow) glow = factor;
    }
  }

  return { x: px + dx, y: py + dy, glow };
}

function renderRippleGrid() {
  if (!canvas || !ctx) return;

  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);

  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const baseColor = isDark ? "rgba(139, 133, 255, 0.048)" : "rgba(108, 99, 255, 0.055)";
  const rippleColor = isDark ? "139, 133, 255" : "108, 99, 255";

  for (let i = RIPPLES.length - 1; i >= 0; i--) {
    RIPPLES[i].radius += RIPPLES[i].speed;
    if (RIPPLES[i].radius >= RIPPLES[i].maxRadius) {
      RIPPLES.splice(i, 1);
    }
  }

  const cols = Math.ceil(width / GRID_SIZE) + 1;
  const rows = Math.ceil(height / GRID_SIZE) + 1;

  ctx.lineWidth = 1;

  // Vertical lines
  for (let c = 0; c <= cols; c++) {
    const baseX = c * GRID_SIZE;
    ctx.beginPath();
    for (let r = 0; r <= rows; r++) {
      const pt = getDisplacedPoint(baseX, r * GRID_SIZE);
      if (r === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = baseColor;
    ctx.stroke();
  }

  // Horizontal lines
  for (let r = 0; r <= rows; r++) {
    const baseY = r * GRID_SIZE;
    ctx.beginPath();
    for (let c = 0; c <= cols; c++) {
      const pt = getDisplacedPoint(c * GRID_SIZE, baseY);
      if (c === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.strokeStyle = baseColor;
    ctx.stroke();
  }

  // Subtle intersection shimmer along active ripple crest
  if (RIPPLES.length > 0) {
    for (let c = 0; c <= cols; c++) {
      for (let r = 0; r <= rows; r++) {
        const pt = getDisplacedPoint(c * GRID_SIZE, r * GRID_SIZE);
        if (pt.glow > 0.08) {
          ctx.fillStyle = `rgba(${rippleColor}, ${(pt.glow * 0.28).toFixed(3)})`;
          ctx.fillRect(pt.x - 1, pt.y - 1, 2, 2);
        }
      }
    }
  }

  requestAnimationFrame(renderRippleGrid);
}

requestAnimationFrame(renderRippleGrid);