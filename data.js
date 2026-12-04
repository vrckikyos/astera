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
    "Astera는 버추얼 스트리머가 오직 '방송'에만 집중할 수 있도록 기술·디자인·운영·비즈니스 전반을 함께하는 버추얼 MCN입니다.",
  email: "sirayuki_@naver.com",     // 일반 문의
  businessEmail: "cv@crevizu.com",  // 광고/제휴 문의
  auditionForm: "https://forms.gle/P2KTXJ9x7coynuEo6", // 오디션 지원서 (구글폼)
  socials: {
    x: "https://x.com/astera_0824?s=11",
    youtube: "https://www.youtube.com/@%EC%95%84%EC%8A%A4%ED%85%8C%EB%9D%BC0824", // @아스테라0824
    cafe: "https://cafe.naver.com/projectuniversee",
  },
  // 하단 사업자 정보 (필요 시 작성)
  footerInfo: "Astera | 대표: 오우주 | 사업자등록번호: 610-44-00946",
};

const STATS = [
  { value: "8", label: "소속 크리에이터" },
  { value: "2", label: "활동 플랫폼" },
  { value: "120K+", label: "누적 팔로워" },
  { value: "24/7", label: "운영 지원" },
];

const STREAMERS = [
  {
    name: "루미아",
    nameEn: "Lumia",
    photo: "", // 예: "images/streamers/lumia.png"
    color: "#8b7bff",
    generation: "1기",
    intro: "새벽빛을 머금은 별의 수호자. 잔잔한 노래와 힐링 토크 담당!",
    tags: ["노래", "저챗", "ASMR"],
    schedule: "월·수·금 21:00",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/" },
      { type: "youtube", url: "https://youtube.com/" },
      { type: "x", url: "https://x.com/" },
    ],
  },
  {
    name: "카이라",
    nameEn: "Kaira",
    photo: "",
    color: "#ff7ab6",
    generation: "1기",
    intro: "에너지 200%! 공포게임도 웃으면서 깨는 텐션 장인.",
    tags: ["게임", "공포", "합방"],
    schedule: "화·목·토 20:00",
    platforms: [
      { type: "soop", url: "https://www.sooplive.co.kr/" },
      { type: "youtube", url: "https://youtube.com/" },
      { type: "x", url: "https://x.com/" },
    ],
  },
  {
    name: "세레나",
    nameEn: "Serena",
    photo: "",
    color: "#4fd1c5",
    generation: "1기",
    intro: "바다별에서 온 인어 공주. 그림 방송과 종합게임을 즐겨요.",
    tags: ["그림", "종합게임", "노래"],
    schedule: "매일 22:00",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/" },
      { type: "x", url: "https://x.com/" },
    ],
  },
  {
    name: "노바",
    nameEn: "Nova",
    photo: "",
    color: "#ffb347",
    generation: "1기",
    intro: "폭발하는 초신성! FPS·전략 게임 실력파 버튜버.",
    tags: ["FPS", "전략", "대회"],
    schedule: "수·금·일 19:00",
    platforms: [
      { type: "soop", url: "https://www.sooplive.co.kr/" },
      { type: "twitch", url: "https://twitch.tv/" },
      { type: "youtube", url: "https://youtube.com/" },
    ],
  },
  {
    name: "유니",
    nameEn: "Yuni",
    photo: "",
    color: "#a3e635",
    generation: "2기",
    intro: "별사탕을 좋아하는 견습 마법사. 시청자와 함께하는 참여형 콘텐츠!",
    tags: ["참여형", "저챗", "리듬게임"],
    schedule: "화·목 21:00 / 일 15:00",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/" },
      { type: "tiktok", url: "https://tiktok.com/" },
      { type: "x", url: "https://x.com/" },
    ],
  },
  {
    name: "하루",
    nameEn: "Haru",
    photo: "",
    color: "#60a5fa",
    generation: "2기",
    intro: "시간을 멈추는 시계탑지기. 스토리 게임과 낭독 방송.",
    tags: ["스토리게임", "낭독", "공부방송"],
    schedule: "월·수·토 23:00",
    platforms: [
      { type: "youtube", url: "https://youtube.com/" },
      { type: "chzzk", url: "https://chzzk.naver.com/" },
    ],
  },
  {
    name: "벨라",
    nameEn: "Bella",
    photo: "",
    color: "#f472b6",
    generation: "2기",
    intro: "우주 카페 사장님. 요리·먹방 시뮬과 수다가 특기.",
    tags: ["시뮬레이션", "수다", "먹방"],
    schedule: "금·토 20:00",
    platforms: [
      { type: "soop", url: "https://www.sooplive.co.kr/" },
      { type: "instagram", url: "https://instagram.com/" },
    ],
  },
  {
    name: "레아",
    nameEn: "Rhea",
    photo: "",
    color: "#c084fc",
    generation: "2기",
    intro: "고대 별자리의 예언자. 타로·보드게임·추리 콘텐츠.",
    tags: ["타로", "보드게임", "추리"],
    schedule: "목·일 21:30",
    platforms: [
      { type: "chzzk", url: "https://chzzk.naver.com/" },
      { type: "youtube", url: "https://youtube.com/" },
      { type: "x", url: "https://x.com/" },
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
