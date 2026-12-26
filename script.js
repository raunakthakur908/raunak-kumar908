// Ambient particles + cursor glow + mouse-following spider + reveal animations
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const glow = document.querySelector(".cursor-glow");
const spider = document.getElementById("spider");
let w, h, particles = [];
const pointer = { x: innerWidth / 2, y: innerHeight / 2 };
let spiderPos = { x: pointer.x, y: pointer.y };

function resize() {
  w = canvas.width = innerWidth * devicePixelRatio;
  h = canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = innerWidth + "px";
  canvas.style.height = innerHeight + "px";
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(85, Math.floor(innerWidth / 15)) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .35, vx: (Math.random() - .5) * .22,
    vy: (Math.random() - .5) * .22, alpha: Math.random() * .45 + .15
  }));
}
addEventListener("resize", resize);
resize();

addEventListener("pointermove", e => {
  pointer.x = e.clientX; pointer.y = e.clientY;
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

function drawParticles() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of particles) {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
    if (p.y < 0 || p.y > innerHeight) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(190,160,255,${p.alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

function moveSpider() {
  // Smoothly ease the spider toward the pointer.
  spiderPos.x += (pointer.x - spiderPos.x) * .075;
  spiderPos.y += (pointer.y - spiderPos.y) * .075;
  const angle = Math.atan2(pointer.y - spiderPos.y, pointer.x - spiderPos.x) * 180 / Math.PI;
  spider.style.transform = `translate3d(${spiderPos.x - 32}px, ${spiderPos.y - 45}px, 0) rotate(${Math.max(-18, Math.min(18, angle * .12))}deg)`;
  requestAnimationFrame(moveSpider);
}
moveSpider();

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-index, .section-heading, .about-grid, .skill-card, .project-row, .journey-card, .cert-strip, .contact-copy, .email-link"
);
revealTargets.forEach(el => el.classList.add("reveal"));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
revealTargets.forEach(el => observer.observe(el));

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// Gentle 3D tilt on the portrait card.
const portrait = document.querySelector(".portrait-card");
if (matchMedia("(hover: hover)").matches) {
  portrait.addEventListener("pointermove", e => {
    const r = portrait.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    portrait.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  });
  portrait.addEventListener("pointerleave", () => portrait.style.transform = "rotate(2deg)");
}
