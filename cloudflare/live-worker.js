/*
 * Astera 홈페이지용 치지직 방송 상태 확인 (Cloudflare Workers 에 붙여 넣는 코드)
 *
 * 치지직은 다른 사이트(홈페이지)에서 방송 상태를 직접 묻는 것을 막아 두었기 때문에,
 * 이 작은 프로그램이 대신 물어보고 결과를 홈페이지에 돌려줍니다.
 *
 * 사용법: https://<워커 주소>/?ids=채널ID1,채널ID2
 * 결과:   { "채널ID": { "live": true, "startedAt": "2026-12-11 14:28:32", "title": "..." }, ... }
 *
 * 비밀번호·열쇠 같은 것은 필요 없습니다. 치지직 채널 ID(영문+숫자 32자리)만 받습니다.
 */
const ALLOWED_ORIGINS = [
  "https://www.asteramcn.com",
  "https://asteramcn.com",
  "https://vrckikyos.github.io",
  "http://localhost:5173",
];
const MAX_IDS = 20;

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Vary": "Origin",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    const ids = (new URL(request.url).searchParams.get("ids") || "")
      .split(",")
      .map((s) => s.trim())
      .filter((s) => /^[0-9a-f]{32}$/.test(s))
      .slice(0, MAX_IDS);

    const result = {};
    await Promise.all(ids.map(async (id) => {
      try {
        const r = await fetch(`https://api.chzzk.naver.com/polling/v2/channels/${id}/live-status`, {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36" },
          cf: { cacheTtl: 30, cacheEverything: true }, // 같은 채널은 30초 동안 다시 묻지 않음
        });
        const c = (await r.json()).content || {};
        if (!c.status) return;
        result[id] = { live: c.status === "OPEN", startedAt: c.status === "OPEN" ? c.openDate : "", title: c.liveTitle || "" };
      } catch (e) { /* 이 채널은 결과에서 빠짐 → 홈페이지는 10분 확인 결과를 그대로 사용 */ }
    }));

    return new Response(JSON.stringify(result), {
      headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=30" },
    });
  },
};
