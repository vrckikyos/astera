/* Astera 홈페이지 렌더링 스크립트 — 내용 수정은 data.js 에서 하세요 */

const PLATFORMS = {
  chzzk:     { label: "CHZZK",     color: "#00ffa3", text: "#04140d" },
  soop:      { label: "SOOP",      color: "#2f6bff", text: "#fff" },
  youtube:   { label: "YouTube",   color: "#ff0033", text: "#fff" },
  twitch:    { label: "Twitch",    color: "#9146ff", text: "#fff" },
  x:         { label: "X",         color: "#e7e9ea", text: "#000" },
  instagram: { label: "Instagram", color: "#e1306c", text: "#fff" },
  tiktok:    { label: "TikTok",    color: "#25f4ee", text: "#000" },
  cafe:      { label: "팬카페",    color: "#03c75a", text: "#fff" },
};
// 방송 플랫폼(필터 버튼에 표시) — 유튜브·SNS는 필터에서 제외 (카드의 링크 버튼은 그대로 표시)
const STREAM_PLATFORMS = ["chzzk", "soop", "twitch"];

const $ = (sel) => document.querySelector(sel);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- 기본 정보 ---------- */
document.querySelectorAll("[data-site]").forEach((el) => {
  el.textContent = SITE[el.dataset.site] ?? "";
});
$("#year").textContent = new Date().getFullYear();
$("#footerInfo").textContent = SITE.footerInfo;
$("#auditionBtn").href = SITE.auditionForm;
$("#mailGeneral").href = `mailto:${SITE.email}`;
$("#mailGeneral").textContent = SITE.email;
$("#mailBiz").href = `mailto:${SITE.businessEmail}`;
$("#mailBiz").textContent = SITE.businessEmail;

$("#footerSocial").innerHTML = Object.entries(SITE.socials)
  .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(PLATFORMS[k]?.label ?? k)}</a>`)
  .join("");

/* ---------- 통계 ---------- */
$("#stats").innerHTML = STATS.map(
  (s) => `<div class="stat"${s.key ? ` data-key="${esc(s.key)}"` : ""}><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`
).join("");

/* 누적 팔로워: followers.json (GitHub Actions 가 매일 갱신) 에서 합계를 불러와 표시 */
fetch("followers.json", { cache: "no-cache" })
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((d) => {
    const box = document.querySelector('.stat[data-key="followers"]');
    if (!box || !Number.isFinite(d.total) || d.total <= 0) return;
    box.querySelector("strong").textContent = d.total.toLocaleString("ko-KR");
    const t = new Date(d.updatedAt);
    if (!isNaN(t)) {
      const note = document.createElement("small");
      note.className = "stat-note";
      note.textContent = `${t.getFullYear()}.${String(t.getMonth() + 1).padStart(2, "0")}.${String(t.getDate()).padStart(2, "0")} 기준 · SOOP·CHZZK·YouTube 합산`;
      box.appendChild(note);
    }
  })
  .catch(() => {}); // 실패하면 data.js 의 기본값 유지

/* ---------- 크리에이터 ---------- */
function placeholderAvatar(name, color) {
  const initial = esc(name.charAt(0));
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'>
    <defs><radialGradient id='g' cx='50%' cy='35%' r='75%'>
      <stop offset='0' stop-color='${color}' stop-opacity='.95'/>
      <stop offset='1' stop-color='#120d2b'/></radialGradient></defs>
    <rect width='300' height='400' fill='url(#g)'/>
    <text x='150' y='120' font-size='46' text-anchor='middle' fill='#fff' opacity='.55'>✦</text>
    <text x='150' y='265' font-size='120' font-weight='800' text-anchor='middle' fill='#fff'
      font-family='Pretendard, sans-serif'>${initial}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function creatorCard(c) {
  const img = c.photo || placeholderAvatar(c.name, c.color);
  const badges = c.platforms
    .map((p) => {
      const meta = PLATFORMS[p.type] ?? { label: p.type, color: "#666", text: "#fff" };
      return `<a class="badge" href="${esc(p.url)}" target="_blank" rel="noopener"
        style="--bg:${meta.color};--fg:${meta.text}">${esc(meta.label)}</a>`;
    })
    .join("");
  return `
  <article class="creator" style="--accent:${esc(c.color)}" data-platforms="${c.platforms.map((p) => p.type).join(" ")}">
    <div class="creator-photo">
      <img src="${esc(img)}" alt="${esc(c.name)} 프로필 이미지" loading="lazy" />
      ${c.generation ? `<span class="gen">${esc(c.generation)}</span>` : ""}
    </div>
    <div class="creator-body">
      <h3>${esc(c.name)}${c.nameEn ? ` <small>${esc(c.nameEn)}</small>` : ""}</h3>
      ${c.intro ? `<p class="intro">${esc(c.intro)}</p>` : ""}
      ${c.tags?.length ? `<div class="tags">${c.tags.map((t) => `<span>#${esc(t)}</span>`).join("")}</div>` : ""}
      ${c.schedule ? `<p class="schedule">🗓 ${esc(c.schedule)}</p>` : ""}
      <div class="badges">${badges}</div>
    </div>
  </article>`;
}

$("#creatorsGrid").innerHTML = STREAMERS.map(creatorCard).join("");
// 사진 파일 경로가 틀렸을 때 기본 이미지로 대체
document.querySelectorAll(".creator img").forEach((img, i) => {
  img.addEventListener("error", () => {
    img.src = placeholderAvatar(STREAMERS[i].name, STREAMERS[i].color);
  }, { once: true });
});

/* 플랫폼 필터 */
const usedPlatforms = STREAM_PLATFORMS.filter((k) => STREAMERS.some((s) => s.platforms.some((p) => p.type === k)));
$("#filters").innerHTML =
  `<button class="chip active" data-filter="all">전체</button>` +
  usedPlatforms.map((k) => `<button class="chip" data-filter="${k}">${PLATFORMS[k].label}</button>`).join("");

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll(".creator").forEach((card) => {
    card.hidden = f !== "all" && !card.dataset.platforms.split(" ").includes(f);
  });
});

/* ---------- 지원 프로그램 ---------- */
// 이모지 대신 쓸 수 있는 로고 아이콘 (data.js 에서 icon: "youtube" 처럼 사용)
const ICONS = {
  youtube: `<svg viewBox="0 0 28 20" role="img" aria-label="YouTube"><rect width="28" height="20" rx="5.5" fill="#ff0033"/><path d="M11.2 5.8v8.4l7.3-4.2z" fill="#fff"/></svg>`,
};
$("#servicesGrid").innerHTML = SERVICES.map(
  (s) => `<div class="card service"><div class="icon">${ICONS[s.icon] ?? esc(s.icon)}</div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>`
).join("");

/* ---------- 협업사 ---------- */
// 로고가 없을 때 표시할 글자: 영문은 앞 2글자(BB), 한글은 첫 글자(멜)
const initials = (s) => (/^[A-Za-z0-9]/.test(s) ? s.replace(/\s.*/, "").slice(0, 2).toUpperCase() : s.charAt(0));
$("#partnersGrid").innerHTML = PARTNERS.map((p) => {
  const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const mark = p.logo
    ? `<div class="partner-mark has-logo${p.logoFill ? " fill" : ""}"><img src="${esc(p.logo)}" alt="${esc(p.name)} 로고" loading="lazy" /></div>`
    : `<div class="partner-mark"><span>${esc(initials(p.nameEn || p.name))}</span></div>`;
  return `
  <a class="card partner" href="${esc(p.url)}" target="_blank" rel="noopener">
    ${mark}
    <div class="partner-body">
      <p class="partner-cat">${esc(p.category)}</p>
      <h3>${esc(p.name)}${p.nameEn ? ` <small>${esc(p.nameEn)}</small>` : ""}</h3>
      <p class="partner-link">${esc(host)} <span aria-hidden="true">↗</span></p>
    </div>
  </a>`;
}).join("");

/* ---------- 소식 ---------- */
$("#newsList").innerHTML = NEWS.map(
  (n) => `<li><time>${esc(n.date)}</time><span class="cat">${esc(n.category)}</span><span class="title">${esc(n.title)}</span></li>`
).join("");

/* 소식은 4개까지 보이고, 5번째는 절반만 흐리게 보이며 나머지는 스크롤 */
const NEWS_VISIBLE = 4;
function fitNewsList() {
  const list = $("#newsList");
  const items = list.children;
  const hasMore = items.length > NEWS_VISIBLE;
  list.classList.toggle("has-more", hasMore);
  if (!hasMore) { list.style.maxHeight = ""; return; }
  const next = items[NEWS_VISIBLE]; // 5번째 항목
  const height = next.offsetTop - list.offsetTop + next.offsetHeight / 2;
  list.style.maxHeight = `${Math.round(height)}px`;
  list.style.setProperty("--fade", `${Math.round(next.offsetHeight * 0.9)}px`);
  updateNewsFade();
}
function updateNewsFade() {
  const list = $("#newsList");
  list.classList.toggle("at-end", list.scrollTop + list.clientHeight >= list.scrollHeight - 2);
}
$("#newsList").addEventListener("scroll", updateNewsFade, { passive: true });
addEventListener("resize", fitNewsList);
fitNewsList();
document.fonts?.ready.then(fitNewsList); // 웹폰트 로드 후 높이 재계산

/* ---------- 오디션 ---------- */
$("#auditionReq").innerHTML = AUDITION.requirements.map((r) => `<li>${esc(r)}</li>`).join("");
$("#auditionSteps").innerHTML = AUDITION.steps
  .map((s, i) => `<li><span class="num">STEP ${i + 1}</span>${esc(s)}</li>`)
  .join("");

/* ---------- 모바일 메뉴 / 헤더 ---------- */
$("#navToggle").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
$("#navLinks").addEventListener("click", (e) => {
  if (e.target.tagName === "A") $("#navLinks").classList.remove("open");
});
window.addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", window.scrollY > 20), { passive: true });

/* ---------- 등장 애니메이션 ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
  { threshold: 0.1 }
);
document.querySelectorAll(".section h2, .creator, .card, .stat, .news-list, .steps li").forEach((el) => {
  el.classList.add("reveal");
  io.observe(el);
});

/* ---------- 별 배경 ---------- */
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
      x: Math.random() * cv.width,
      y: Math.random() * cv.height,
      r: (Math.random() * 1.3 + 0.3) * devicePixelRatio,
      p: Math.random() * Math.PI * 2,
      s: Math.random() * 0.02 + 0.005,
      // 대부분 흰 별, 일부는 로고 색(하늘색/라벤더)
      c: Math.random() < 0.75 ? "#ffffff" : Math.random() < 0.5 ? "#97caf5" : "#c19bf8",
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const st of stars) {
      st.p += st.s;
      ctx.globalAlpha = 0.35 + Math.sin(st.p) * 0.35;
      ctx.fillStyle = st.c;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }
  addEventListener("resize", resize);
  resize();
  draw();
})();
