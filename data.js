/* =========================================================
 *  Astera 홈페이지 데이터 파일
 *  ---------------------------------------------------------
 *  홈페이지 내용은 대부분 이 파일만 수정하면 바뀝니다.
 *  (HTML/CSS를 몰라도 글자만 바꾸면 됩니다)
 *
 *  ▸ 스트리머 사진: images/streamers/ 폴더에 넣고 photo 경로를 적으세요.
 *    photo 를 "" 로 비워두면 자동으로 별 모양 기본 이미지가 표시됩니다.
 *  ▸ 플랫폼 키: chzzk, soop, youtube, twitch, x, instagram, tiktok, cafe
 * ========================================================= */

const SITE = {
  name: "Astera",
  nameKo: "아스테라",
  tagline: "별처럼 빛나는 버추얼 크리에이터의 무대",
  description:
    "모든 별은 저마다의 빛을 가지고 있습니다. Astera는 스트리머가 자신만의 빛을 찾고 더 밝게 빛날 수 있도록 함께 성장하는 버추얼 MCN입니다.",
  email: "sirayuki_@naver.com",     // 일반 문의
  businessEmail: "cv@crevizu.com",  // 광고/제휴 문의
  // 치지직 방송 상태를 실시간으로 확인해 주는 Cloudflare 워커 주소 (cloudflare/live-worker.js).
  // 비워 두면 치지직은 GitHub가 약 10분마다 확인한 결과(live.json)를 사용합니다.
  liveApi: "https://astera-live.sirayuki.workers.dev/",
  auditionForm: "https://forms.gle/P2KTXJ9x7coynuEo6", // 오디션 지원서 (구글폼)
  socials: {
    x: "https://x.com/astera_0824?s=11",
    youtube: "https://www.youtube.com/@%EC%95%84%EC%8A%A4%ED%85%8C%EB%9D%BC0824", // @아스테라0824
    cafe: "https://cafe.naver.com/projectuniversee",
    instagram: "https://www.instagram.com/astera_official_/",
    shop: "https://marpple.shop/kr/Astera_official", // 공식 굿즈샵 (마플샵)
  },
  // 하단 사업자 정보 (필요 시 작성)
  footerInfo: "Astera | 대표: 오우주 | 사업자등록번호: 610-44-00946 | 주소: 서울특별시 금천구 가산디지털1로 70 910호",
};

const STATS = [
  { value: "8", label: "소속 크리에이터" },
  { value: "2", label: "활동 플랫폼" },
  // 누적 팔로워는 followers.json(매일 자동 갱신)의 합계로 자동 교체됩니다. 아래 값은 불러오기 실패 시 표시용.
  { value: "24K+", label: "누적 팔로워", key: "followers" },
  { value: "24/7", label: "연락 응대" },
];

// 소속 크리에이터
//  - photo: images/streamers/ 폴더에 사진을 넣고 경로를 적으세요. 비워두면 기본 이미지가 나옵니다.
//  - intro(소개), tags(태그), schedule(방송 시간)은 비워두면 카드에서 자동으로 숨겨집니다.
//  - 팔로워 자동 집계 대상은 followers-config.json 에서 따로 관리합니다.
const STREAMERS = [
  {
    name: "조아라",
    nameEn: "Joara",
    photo: "images/streamers/joara.png",
    color: "#97caf5",
    intro: "숲(SOOP)에서 방송하는 조아라예요 (´▽`ʃ♡ƪ)",
    tags: ["노래", "저챗"],
    schedule: "",
    platforms: [
      { type: "soop", url: "https://www.sooplive.com/station/joaras2" },
      { type: "youtube", url: "https://www.youtube.com/@%EC%A1%B0%EC%95%84%EB%9D%BC-l1y" },
    ],
  },
  {
    name: "노아란",
    nameEn: "Roharan",
    photo: "images/streamers/roharan.png",
    color: "#a9b5f6",
    intro: "SOOP에서 방송하는 119살 바위너구리 노아란!",
    tags: ["노래", "콘서트"],
    schedule: "",
    platforms: [
      { type: "soop", url: "https://www.sooplive.com/station/aranroh" },
      { type: "youtube", url: "https://www.youtube.com/@aarann119" },
    ],
  },
  {
    name: "이귤락",
    nameEn: "Leegyoollock",
    photo: "images/streamers/gyoollock.png",
    color: "#c19bf8",
    intro: "귤에 붙은 하얀 거, 그 이름이 바로 귤락!",
    tags: ["노래", "게임", "일상"],
    schedule: "",
    platforms: [
      { type: "soop", url: "https://www.sooplive.com/station/gyoollock2" },
      { type: "youtube", url: "https://www.youtube.com/@gyoollock" },
    ],
  },
  {
    name: "푸르다",
    nameEn: "Purda",
    photo: "images/streamers/purda.png",
    color: "#7fd3e8",
    intro: "치지직에서 방송하는 우주해파리🪼",
    tags: ["애니", "명일방주", "게임"],
    schedule: "",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/2aad85c87347d0fe28445865615e26f8" },
      { type: "youtube", url: "https://www.youtube.com/@always_purda" },
    ],
  },
  {
    name: "코멧",
    nameEn: "Comet",
    photo: "images/streamers/comet.png",
    color: "#8fb8ff",
    intro: "치지직에서 방송하는 금붕어, 코멧이에요 (≧∇≦)ﾉ",
    tags: ["명일방주", "게임"],
    schedule: "",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/b2d5af771e2ace887c86e514e953b4f2" },
      { type: "youtube", url: "https://www.youtube.com/@Comet_030" },
    ],
  },
  {
    name: "세랑",
    nameEn: "Serang",
    photo: "images/streamers/serang.png",
    color: "#b7a6ff",
    intro: "팬들의 마음을 살랑살랑 흔드는 세랑이",
    tags: ["게임", "노래뱅", "소통"],
    schedule: "",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/71a3d031b8583db2e70398222c5a2393" },
      { type: "youtube", url: "https://www.youtube.com/@serang_0425" },
    ],
  },
  {
    name: "멜린",
    nameEn: "Melin",
    photo: "images/streamers/melin.png",
    color: "#d8a8f5",
    intro: "음악이 하고 싶어서 인간이 된 멜론 인형 💚",
    tags: ["노래", "음악"],
    schedule: "",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/390687bafe777dcbfe204a4373e41125" },
      { type: "youtube", url: "https://www.youtube.com/@melin%EB%A9%9C%EB%A6%B0" },
    ],
  },
  {
    name: "우주최강먼지",
    nameEn: "Dust",
    photo: "images/streamers/dust.png",
    color: "#9aa7ff",
    intro: "나야. 김먼지.",
    tags: ["노래", "게임", "마크"],
    schedule: "",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/9b7304df7b3b6e16b2637a284f30671a" },
      { type: "youtube", url: "https://www.youtube.com/@%EC%9A%B0%EC%A3%BC%EC%B5%9C%EA%B0%95%EB%A8%BC%EC%A7%80" },
    ],
  },
];

// 회사가 제공하는 지원 항목
const SERVICES = [
  {
    icon: "youtube", // 유튜브 로고 (main.js 의 ICONS 참고)
    title: "유튜브 컨설팅",
    desc: "유튜브 편집 및 성장 방향성 관리를 통해 방송 콘텐츠와 직접 연결된 피드백을 제공합니다.",
  },
  {
    icon: "🎙️",
    title: "녹음 · 믹싱 지원",
    desc: "수원 소재의 전문 PD님이 직접 디렉팅, 믹싱, 레코딩이 가능한 녹음실을 무료 또는 합리적인 가격에 제공합니다.",
  },
  {
    icon: "📢",
    title: "광고 · 브랜드 협업",
    desc: "게임사·브랜드 광고를 직접 연결하고 계약·정산까지 회사가 대행합니다.",
  },
  {
    icon: "🤝",
    title: "합방 · 콘텐츠 기획",
    desc: "소속 크리에이터 간 합동 방송, 시즌 이벤트, 오프라인 행사를 정기적으로 기획합니다.",
  },
  {
    icon: "🛡️",
    title: "법률 · 멘탈 케어",
    desc: "악성 댓글·저작권 대응, 정기 상담 프로그램으로 크리에이터를 보호합니다.",
  },
  {
    icon: "🛍️",
    title: "굿즈 제작",
    desc: "협업기업을 통한 굿즈 생산, MOQ관리를 지원합니다.",
  },
  {
    icon: "📊",
    title: "데이터 · 성장 컨설팅",
    desc: "방송 통계 분석과 1:1 매니저 피드백으로 맞춤형 성장 전략을 제시합니다.",
  },
];

// 협업사 — logo 에 이미지 경로를 넣으면 로고가, 비워두면 이름 첫 글자가 표시됩니다 (로고 파일은 images/partners/ 에)
const PARTNERS = [
  {
    name: "멜리고",
    nameEn: "",
    category: "올인원 3D 방송 툴",
    url: "https://kr.ftsame.com/",
    logo: "images/partners/meligo.png",
    logoFill: true, // 로고 이미지에 자체 배경색이 있어서 칸을 꽉 채움
  },
  {
    name: "팬시티",
    nameEn: "",
    category: "버추얼 팬덤 플랫폼",
    url: "https://www.fancity.io/",
    logo: "images/partners/fancity.png",
    logoFill: true, // 로고 이미지에 자체 배경색이 있어서 칸을 꽉 채움
  },
  {
    name: "BB88 Studio",
    nameEn: "",
    category: "녹음, 믹싱, 에디팅을 한번에",
    url: "https://www.bb88studio.com/",
    logo: "images/partners/bb88-studio.png",
    logoFill: true, // 로고 이미지에 자체 배경색이 있어서 칸을 꽉 채움
  },
  {
    name: "HGE Games",
    nameEn: "",
    category: "인디 게임 개발, 크리에이터 게임 파트너",
    url: "https://hgecreator.com/",
    logo: "images/partners/hge-games.png",
  },
];

// 노래 (커버곡) — 최신 곡을 맨 위에 추가하세요
//  - id: 유튜브 영상 주소의 v= 뒤 11글자 (youtu.be/여기 부분)
//  - title: 곡 제목, artist: 원곡 가수 (모르면 ""), singer: 부른 크리에이터 (여럿이면 쉼표로)
//  - "전체 재생" 버튼은 이 목록 순서대로 유튜브에서 이어서 재생됩니다 (최대 50곡)
const SONGS = [
  { id: "OzCYO79YRWQ", title: "첫 눈", artist: "EXO", singer: "푸르다, 설도담" },
  { id: "chrFJEzHaEs", title: "히로인 (ヒロイン)", artist: "back number", singer: "노아란" },
  { id: "BOmk8tx9eUA", title: "White", artist: "이세계아이돌", singer: "조아라, 노아란, 이귤락" },
  { id: "MfgcHL1YqEI", title: "태양물고기", artist: "윤하", singer: "코멧" },
  { id: "Xp3bSz0cX3w", title: "Glamorous Sky", artist: "Mika Nakashima", singer: "우주최강먼지" },
  { id: "GreXBhFVsGE", title: "피날레 (フィナーレ)", artist: "eill", singer: "우주최강먼지" },
  { id: "vhDxVafJmhE", title: "좋아해..", artist: "죠지", singer: "이귤락" },
  { id: "us0n2CcSSho", title: "내가 죽으려고 생각한 것은", artist: "나카시마 미카", singer: "노아란" },
  { id: "6mQa5dPFoHo", title: "PRETENDER", artist: "Official髭男dism", singer: "노아란" },
  { id: "JY-lhG7cfxI", title: "사랑 감기에 실려 (恋風邪にのせて)", artist: "Vaundy", singer: "우주최강먼지" },
  { id: "fLZRfI_xOEk", title: "Leo", artist: "유우리", singer: "노아란" },
  { id: "0VxSJDKbXvU", title: "피차일반 (彼此一般)", artist: "음율", singer: "조아라" },
  { id: "PZPS735r2Ic", title: "선잠", artist: "제이레빗", singer: "노아란" },
  { id: "loz1Q5iTVCg", title: "ASH ISLAND OST", artist: "ASH ISLAND", singer: "이귤락 X 김긍락" },
  { id: "QA6Xq2egW_M", title: "빌려줄게", artist: "신용재", singer: "노아란" },
  { id: "LOu5WxbkmPc", title: "시시한 청춘에 남기는 노래", artist: "", singer: "멜린" },
  { id: "8WEg5TjTAHo", title: "숲속의 작은 레스토랑 (森の小さなレストラン)", artist: "테시마 아오이", singer: "이귤락" },
  { id: "RG0L_UhbpSA", title: "바나나차차", artist: "뽀로로", singer: "이귤락" },
  { id: "YJm6cumkyLE", title: "호랑수월가", artist: "나의 호랑이님 OST", singer: "멜린" },
  { id: "dchxc40cJPI", title: "Going Home", artist: "김윤아", singer: "조아라" },
  { id: "47M2W4Xf24I", title: "프로포즈 (プロポーズ)", artist: "natori", singer: "우주최강먼지" },
  { id: "sPRnt0rUpz8", title: "팬 서비스 (ファンサ) 한국어", artist: "HoneyWorks", singer: "이귤락" },
  { id: "ImyQulGhGk0", title: "몸매 (트롯 ver.)", artist: "박재범", singer: "노아란" },
  { id: "GdfEcFF03_k", title: "Snowman", artist: "Sia", singer: "노아란" },
  { id: "G8PzIpGYnYw", title: "When This Rain Stops", artist: "WENDY", singer: "노아란" },
  { id: "don_yftddDE", title: "Promise", artist: "에픽세븐 OST", singer: "노아란" },
  { id: "QugAwxmposE", title: "I", artist: "태연", singer: "노아란" },
  { id: "SiOibN3_xsg", title: "시작의 아이 (ハジマリのコ)", artist: "MAKTUB", singer: "노아란" },
  { id: "8Mg8DWe5lAM", title: "Always Remember Us This Way", artist: "Lady Gaga", singer: "노아란" },
  { id: "_AjCJ9Gd2QU", title: "Drowning", artist: "WOODZ", singer: "노아란" },
  { id: "qsOra_paQgs", title: "Sweet Dreams, My Dear", artist: "로스트아크 OST", singer: "노아란" },
  { id: "fpulNh99M9g", title: "역광 (逆光)", artist: "Ado", singer: "노아란" },
  { id: "N3hIIVorGf4", title: "나는 최강 (私は最強)", artist: "Ado", singer: "노아란" },
  { id: "VP691c_iP_I", title: "GOLDEN", artist: "HUNTR/X", singer: "노아란" },
  { id: "Cp3gxGFNLPE", title: "오리 날다", artist: "체리필터", singer: "노아란" },
  { id: "QAFr4pFMj3o", title: "고마워 (ありがとう)", artist: "SUPER BEAVER", singer: "우주최강먼지" },
  { id: "lRn2lH0gSZg", title: "Butterfly", artist: "디지몬 어드벤처 OP", singer: "우주최강먼지" },
  { id: "9IN3iOBfqmI", title: "아무것도 아니야 (なんでもないや)", artist: "RADWIMPS", singer: "우주최강먼지" },
  { id: "78hRJWDgS4U", title: "mela!", artist: "녹황색사회", singer: "우주최강먼지" },
  { id: "DcKLs5aGJls", title: "괴수의 꽃 노래 (怪獣の花唄)", artist: "Vaundy", singer: "우주최강먼지" },
];

// 공지 / 뉴스 — 최신 소식을 맨 위에 추가하세요
const NEWS = [
  { date: "2026.09", category: "데뷔", title: "푸르다, 코멧, 세랑, 멜린, 우주최강먼지 CHZZK 데뷔" },
  { date: "2026.08", category: "공지", title: "사명 Astera 변경 및 모션캡쳐 스튜디오 '크레비쥬'와 합병" },
  { date: "2025.08", category: "이벤트", title: "노아란 단독콘서트" },
  { date: "2025.07", category: "데뷔", title: "SOOP 이귤락 데뷔" },
  { date: "2025.05", category: "데뷔", title: "SOOP 노아란 데뷔" },
  { date: "2025.03", category: "데뷔", title: "SOOP 조아라 데뷔" },
  { date: "2025.03", category: "론칭", title: "버추얼 MCN 엔터테인먼트 프로젝트 유니버스 론칭" },
];

// 오디션 지원 자격 / 절차
const AUDITION = {
  requirements: [
    "만 19세 이상 여성, 주 3회 이상 방송 가능하신 분",
    "서브컬쳐에 이해도가 높으신 분",
    "노래·게임·토크 등 자신만의 강점이 있으신 분",
    "본인의 방송에 적극적으로 투자할 의향이 있으신 분",
  ],
  steps: ["서류 접수", "영상/방송 심사", "오프라인 면접", "계약 및 데뷔 준비"],
};
