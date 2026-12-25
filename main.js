/* Astera 홈페이지 렌더링 스크립트 — 내용 수정은 data.js 에서 하세요 */

/* ---------- 페이지를 열면 항상 맨 위에서 시작 ----------
   브라우저가 이전에 보던 위치를 기억해 그 자리로 가는 것을 끔.
   단, #audition 처럼 특정 섹션 주소를 처음 열었을 때는 그 섹션으로 이동 (새로고침·뒤로가기는 맨 위) */
(function startAtTop() {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const nav = performance.getEntriesByType("navigation")[0];
  const type = nav ? nav.type : "navigate";
  if (location.hash && type === "navigate") return;
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  let touched = false; // 사용자가 이미 스크롤을 시작했으면 다시 끌어올리지 않음
  ["wheel", "touchstart", "keydown", "mousedown"].forEach((e) =>
    window.addEventListener(e, () => (touched = true), { once: true, passive: true }));
  const top = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  top();
  window.addEventListener("load", () => { if (!touched) top(); }, { once: true });
})();

// 메뉴·버튼(#소개, #오디션 …)을 눌러도 주소창에 #가 붙지 않게: 나중에 주소로 다시 열었을 때 중간부터 뜨지 않도록
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  const id = a.getAttribute("href").slice(1);
  const target = id ? document.getElementById(id) : null;
  if (!target && id) return;
  e.preventDefault();
  if (id === "home" || !target) window.scrollTo({ top: 0 });
  else target.scrollIntoView();
});

const PLATFORMS = {
  chzzk:     { label: "CHZZK",     color: "#00ffa3", text: "#04140d" },
  soop:      { label: "SOOP",      color: "#2f6bff", text: "#fff" },
  youtube:   { label: "YouTube",   color: "#ff0033", text: "#fff" },
  twitch:    { label: "Twitch",    color: "#9146ff", text: "#fff" },
  x:         { label: "X",         color: "#e7e9ea", text: "#000" },
  instagram: { label: "Instagram", color: "#e1306c", text: "#fff" },
  tiktok:    { label: "TikTok",    color: "#25f4ee", text: "#000" },
  cafe:      { label: "팬카페",    color: "#03c75a", text: "#fff" },
  shop:      { label: "굿즈샵",    color: "#c19bf8", text: "#0b0a24" },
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
$("#mailGeneral").textContent = SITE.email;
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
      <span class="live-badge" data-live-name="${esc(c.name)}" hidden>LIVE</span>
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

/* LIVE 표시 — 방송 중이면 빨간 LIVE(누르면 방송으로 이동), 아니면 회색 LIVE
   1) live.json: GitHub Actions 가 약 10분마다 갱신 (기본값, 그리고 누가 어느 채널인지 정보)
   2) SOOP: 방문자 브라우저가 SOOP 에 직접 확인 (실시간)
   3) 치지직: SITE.liveApi(Cloudflare 워커)가 있으면 그걸로 확인 (실시간)
   페이지를 켜 둔 동안 2분마다 다시 확인 */
const getJson = (url) => fetch(url, { cache: "no-store" }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

async function fetchLiveStatus() {
  const base = (await getJson(`live.json?t=${Date.now()}`)).creators || {};
  const st = {};
  const soop = {}, chzzk = {};
  for (const [name, s] of Object.entries(base)) {
    st[name] = { live: s.live === true, url: s.url };
    const m = /play\.sooplive\.co\.kr\/([^/?#]+)/.exec(s.url || "");
    const z = /chzzk\.naver\.com\/live\/([0-9a-f]{32})/.exec(s.url || "");
    if (m) soop[name] = m[1];
    if (z) chzzk[name] = z[1];
  }
  const jobs = Object.entries(soop).map(([name, id]) =>
    getJson(`https://chapi.sooplive.co.kr/api/${encodeURIComponent(id)}/station`)
      .then((d) => { if (d && d.station) st[name].live = d.broad != null; })
      .catch(() => {}));
  const ids = Object.values(chzzk);
  if (SITE.liveApi && ids.length) {
    jobs.push(getJson(`${SITE.liveApi}?ids=${ids.join(",")}`)
      .then((d) => {
        for (const [name, id] of Object.entries(chzzk)) {
          if (d[id] && typeof d[id].live === "boolean") st[name].live = d[id].live;
        }
      })
      .catch(() => {}));
  }
  await Promise.all(jobs);
  return st;
}

function updateLive() {
  fetchLiveStatus()
    .then((st) => {
      document.querySelectorAll(".live-badge").forEach((el) => {
        const s = st[el.dataset.liveName];
        if (!s) return;
        const on = s.live === true;
        el.classList.toggle("on", on);
        el.hidden = false;
        let link = el.closest("a.live-link");
        if (on && s.url && !link) {
          link = document.createElement("a");
          link.className = "live-link";
          link.target = "_blank";
          link.rel = "noopener";
          el.replaceWith(link);
          link.appendChild(el);
        }
        if (link) {
          if (on) { link.href = s.url; link.title = "지금 방송 중 - 눌러서 보러 가기"; }
          else { link.replaceWith(el); }
        }
        el.title = on ? "지금 방송 중" : "방송 중이 아님";
      });
    })
    .catch(() => {}); // 못 읽으면 LIVE 표시를 숨긴 채로 둠
}
updateLive();
setInterval(updateLive, 2 * 60 * 1000);

/* 플랫폼 필터 */
const usedPlatforms = STREAM_PLATFORMS.filter((k) => STREAMERS.some((s) => s.platforms.some((p) => p.type === k)));
$("#filters").innerHTML =
  `<button class="chip active" data-filter="all">전체</button>` +
  usedPlatforms.map((k) => `<button class="chip" data-filter="${k}">${PLATFORMS[k].label}</button>`).join("");

$("#filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  $("#filters").querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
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

/* ---------- 노래 (data.js 의 SONGS + 자동으로 찾은 songs.json → 크리에이터별로 골라 보기, 전체 재생은 유튜브로 이어서 재생) ---------- */
(function music() {
  if (typeof SONGS === "undefined") return;
  const PAGE = 8; // 처음에 보여줄 곡 수 (더 보기로 펼침)
  const grid = $("#songGrid"), more = $("#songMore"), playAll = $("#songPlayAll"), bar = $("#songFilters");
  let filter = "all", expanded = false, ALL = SONGS.slice();

  const list = () => (filter === "all" ? ALL : ALL.filter((s) => s.singer.includes(filter)));
  // 노래가 있는 크리에이터만 필터 버튼으로 (크리에이터 목록 순서대로)
  function buildFilters() {
    const singers = STREAMERS.map((c) => c.name).filter((n) => ALL.some((s) => s.singer.includes(n)));
    if (filter !== "all" && !singers.includes(filter)) filter = "all";
    bar.innerHTML =
      `<button class="chip${filter === "all" ? " active" : ""}" data-song-filter="all">전체 <small>${ALL.length}</small></button>` +
      singers.map((n) => `<button class="chip${filter === n ? " active" : ""}" data-song-filter="${esc(n)}">${esc(n)} <small>${ALL.filter((s) => s.singer.includes(n)).length}</small></button>`).join("");
  }

  const card = (s) => {
    const title = s.artist ? `${s.title} - ${s.artist}` : s.title;
    return `
    <button type="button" class="song-card" data-id="${esc(s.id)}" data-title="${esc(title)}" data-channel="${esc(s.singer)}"
      aria-label="${esc(s.singer)} - ${esc(title)} 재생">
      <span class="video-thumb">
        <img src="https://i.ytimg.com/vi/${esc(s.id)}/mqdefault.jpg" alt="" loading="lazy" decoding="async" width="320" height="180" />
        <span class="video-play" aria-hidden="true"></span>
      </span>
      <span class="song-meta">
        <span class="video-channel">${esc(s.singer)}</span>
        <span class="song-title">${esc(s.title)}</span>
        ${s.artist ? `<span class="song-artist">${esc(s.artist)}</span>` : ""}
      </span>
    </button>`;
  };

  function render() {
    const items = list();
    grid.innerHTML = (expanded ? items : items.slice(0, PAGE)).map(card).join("");
    more.hidden = expanded || items.length <= PAGE;
    more.textContent = `더 보기 (${items.length - PAGE}곡)`;
    const ids = items.slice(0, 50).map((s) => s.id).join(",");
    playAll.href = `https://www.youtube.com/watch_videos?video_ids=${ids}`;
    playAll.textContent = `▶ ${filter === "all" ? "전체" : filter} 노래 이어서 듣기`;
  }

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    bar.querySelectorAll(".chip").forEach((b) => b.classList.toggle("active", b === btn));
    filter = btn.dataset.songFilter;
    expanded = false;
    render();
  });
  more.addEventListener("click", () => { expanded = true; render(); });

  function show() {
    if (!ALL.length) return;
    buildFilters();
    render();
    $("#music").hidden = false;
  }
  show();

  // 자동으로 찾은 새 노래(songs.json)를 맨 앞에 붙임 (직접 넣은 SONGS 와 겹치면 SONGS 쪽을 씀)
  fetch("songs.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => {
      const have = new Set(SONGS.map((s) => s.id));
      const auto = (Array.isArray(d.songs) ? d.songs : [])
        .filter((s) => s && /^[A-Za-z0-9_-]{11}$/.test(s.id) && s.title && s.singer && !have.has(s.id));
      if (!auto.length) return;
      ALL = auto.concat(SONGS);
      show();
    })
    .catch(() => {});
})();

/* ---------- 영상 (videos.json → 오른쪽에서 왼쪽으로 흐르는 줄, 누르면 페이지 안에서 재생) ---------- */
(function videos() {
  const section = $("#videos");
  const rowsBox = $("#videoRows");
  const modal = $("#videoModal");
  const frame = $("#videoFrame");
  let lastFocus = null;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const fmtDate = (s) => {
    const d = new Date(s);
    return isNaN(d) ? "" : `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
  };
  const card = (v) => `
    <button type="button" class="video-card${v.short ? " short" : ""}" data-id="${esc(v.id)}" data-title="${esc(v.title)}" data-channel="${esc(v.channel)}"${v.short ? " data-short" : ""}
      aria-label="${esc(v.channel)} - ${esc(v.title)} 재생">
      <span class="video-thumb">
        <img src="https://i.ytimg.com/vi/${esc(v.id)}/${v.short ? "hqdefault" : "mqdefault"}.jpg" alt="" decoding="async" width="320" height="180" />
        <span class="video-play" aria-hidden="true"></span>
      </span>
      <span class="video-meta">
        <span class="video-channel">${esc(v.channel)}</span>
        <span class="video-title">${esc(v.title)}</span>
        <span class="video-date">${fmtDate(v.publishedAt)}</span>
      </span>
    </button>`;

  function render(list) {
    // 위 줄: 롱폼, 아래 줄: 숏폼(쇼츠). 비어 있는 줄은 만들지 않음
    const rows = [
      { label: "롱폼", items: list.filter((v) => !v.short), cls: "" },
      { label: "숏폼", items: list.filter((v) => v.short), cls: " shorts slow" },
    ].filter((r) => r.items.length);
    rowsBox.innerHTML = rows
      .map(({ label, cls }) => `
      <p class="video-row-label container">${label}</p>
      <div class="video-row${cls}"><div class="video-track"></div></div>`)
      .join("");
    section.hidden = false;
    rowsBox.querySelectorAll(".video-row").forEach((row, i) => {
      if (reduceMotion) {
        // 움직임 줄이기 설정: 흐르지 않고 손으로 넘겨 보기
        row.firstElementChild.innerHTML = rows[i].items.slice(0, 40).map(card).join("");
      } else {
        flow(row, rows[i].items, row.classList.contains("slow") ? 32 : 45);
      }
    });
  }

  // 한 줄을 오른쪽→왼쪽으로 흘림. 화면에 필요한 만큼의 카드만 두고,
  // 왼쪽으로 빠져나간 카드는 지우고 다음 영상을 오른쪽 끝에 붙여서 전체 목록을 차례로 보여줌
  // (카드를 수백 개 한꺼번에 움직이면 브라우저가 버거워 끊기므로)
  function flow(row, items, speed) {
    const track = row.firstElementChild;
    const tpl = document.createElement("template");
    let next = 0, x = 0, last = 0, hover = false, focused = false, onScreen = true;

    const fill = () => {
      // 화면 폭 + 여유분(카드 몇 장)까지 오른쪽을 채워 둠 → 이미지가 미리 로드됨
      const need = row.clientWidth + 900;
      let end = track.lastElementChild ? track.lastElementChild.offsetLeft + track.lastElementChild.offsetWidth : 0;
      while (end + x < need) {
        tpl.innerHTML = card(items[next++ % items.length]).trim();
        const el = track.appendChild(tpl.content.firstElementChild);
        end = el.offsetLeft + el.offsetWidth;
      }
    };
    fill();

    row.addEventListener("mouseenter", () => (hover = true));
    row.addEventListener("mouseleave", () => (hover = false));
    row.addEventListener("focusin", (e) => (focused = e.target.matches(":focus-visible")));
    row.addEventListener("focusout", () => (focused = false));
    new IntersectionObserver(([en]) => (onScreen = en.isIntersecting)).observe(row);
    window.addEventListener("resize", fill);

    const tick = (t) => {
      const dt = last ? Math.min(t - last, 100) : 0;
      last = t;
      if (onScreen && !hover && !focused && modal.hidden && !document.hidden) {
        x -= (speed * dt) / 1000;
        const first = track.firstElementChild;
        const w = track.children[1] ? track.children[1].offsetLeft : first.offsetWidth;
        if (-x >= w) {
          first.remove();
          x += w;
          fill();
        }
        track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function open(btn) {
    lastFocus = btn;
    const id = btn.dataset.id;
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1"
      title="${esc(btn.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    $("#videoModalTitle").textContent = btn.dataset.title;
    $("#videoModalChannel").textContent = btn.dataset.channel;
    modal.classList.toggle("is-short", btn.hasAttribute("data-short"));
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".video-modal-close").focus();
  }
  function close() {
    if (modal.hidden) return;
    frame.innerHTML = ""; // 재생 중지
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    lastFocus?.focus({ preventScroll: true });
  }

  // 영상 줄과 노래 목록의 카드를 누르면 같은 재생 창에서 재생
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".video-card, .song-card");
    if (btn) open(btn);
  });
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  fetch("videos.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => { if (Array.isArray(d.videos) && d.videos.length) render(d.videos); })
    .catch(() => {}); // 목록이 없으면 섹션을 숨긴 채로 둠
})();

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
