/* 2차 창작 가이드라인 페이지 스크립트 — 내용은 guideline.html 에서 직접 수정 */
const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LABELS = { x: "X", youtube: "YouTube", cafe: "팬카페", instagram: "Instagram", shop: "굿즈샵", tiktok: "TikTok", chzzk: "CHZZK", soop: "SOOP", twitch: "Twitch" };

document.querySelectorAll("[data-site]").forEach((el) => (el.textContent = SITE[el.dataset.site] ?? ""));
$("#year").textContent = new Date().getFullYear();
$("#footerInfo").textContent = SITE.footerInfo;
$("#footerSocial").innerHTML = Object.entries(SITE.socials)
  .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(LABELS[k] ?? k)}</a>`)
  .join("");

$("#navToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
window.addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", window.scrollY > 20), { passive: true });
$("#nav").classList.add("scrolled");

/* 별 배경 (main.js 와 같은 효과) */
(function starfield() {
  const cv = $("#starfield");
  const ctx = cv.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  function resize() {
    cv.width = innerWidth * devicePixelRatio;
    cv.height = innerHeight * devicePixelRatio;
    const n = Math.min(220, Math.floor((innerWidth * innerHeight) / 7000));
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * cv.width, y: Math.random() * cv.height,
      r: (Math.random() * 1.3 + 0.3) * devicePixelRatio,
      p: Math.random() * Math.PI * 2, s: Math.random() * 0.02 + 0.005,
      c: Math.random() < 0.75 ? "#ffffff" : Math.random() < 0.5 ? "#97caf5" : "#c19bf8",
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const st of stars) {
      st.p += st.s;
      ctx.globalAlpha = 0.35 + Math.sin(st.p) * 0.35;
      ctx.fillStyle = st.c;
      ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  draw();
})();
