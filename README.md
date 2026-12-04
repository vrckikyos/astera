# Astera 버추얼 MCN 홈페이지

서버 없이 동작하는 **정적 웹사이트**(HTML/CSS/JS)라서 **호스팅비 0원**으로 운영할 수 있습니다.
DB나 백엔드 서버가 필요 없어서 유지보수와 보안 부담도 거의 없습니다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 페이지 뼈대 |
| `style.css` | 디자인 |
| `main.js` | 화면 그리기 (보통 수정할 필요 없음) |
| **`data.js`** | **홈페이지 내용 — 대부분 이 파일만 고치면 됩니다** |
| `images/streamers/` | 스트리머 프로필 사진 넣는 곳 |

## 내용 수정 방법

1. **스트리머 추가/수정**: `data.js`의 `STREAMERS` 목록에서 블록 하나를 복사해 붙여넣고 내용을 바꿉니다.
2. **사진 넣기**: `images/streamers/lumia.png`처럼 사진을 넣고, `photo: "images/streamers/lumia.png"`로 적습니다.
   - 세로 3:4 비율(예: 600×800)을 권장합니다. 1MB 이하로 줄이면 빨리 뜹니다.
   - 비워두면 별 모양 기본 이미지가 자동으로 표시됩니다.
3. **방송 플랫폼**: `platforms`에 `{ type: "chzzk", url: "방송국 주소" }`를 추가합니다.
   - 사용 가능: `chzzk`(치지직), `soop`, `youtube`, `twitch`, `x`, `instagram`, `tiktok`, `cafe`
4. 지원 프로그램(`SERVICES`), 공지(`NEWS`), 오디션(`AUDITION`), 연락처(`SITE`)도 같은 방식으로 수정합니다.

> 확인: `index.html`을 더블클릭하면 브라우저에서 바로 미리볼 수 있습니다.

## 무료 배포 방법 (3가지 중 하나 선택)

### 방법 A. Cloudflare Pages (추천 — 가장 빠르고 트래픽 무제한)
1. https://pages.cloudflare.com 에서 무료 가입
2. **Workers & Pages → Create → Pages → Upload assets(직접 업로드)** 선택
3. 이 폴더 전체를 드래그&드롭 → Deploy
4. `astera.pages.dev` 같은 무료 주소가 생깁니다. 수정 후에는 다시 업로드하면 됩니다.

### 방법 B. GitHub Pages (수정 이력 관리가 편함)
1. GitHub에 무료 가입 → 새 저장소(public) 생성
2. **Add file → Upload files**로 이 폴더의 파일을 전부 업로드
3. **Settings → Pages → Branch: main / (root)** 선택 후 Save
4. `아이디.github.io/저장소이름` 주소로 공개됩니다.
   - 이후에는 GitHub 웹에서 `data.js`를 직접 수정하면 1~2분 안에 반영됩니다.

### 방법 C. Netlify Drop
1. https://app.netlify.com/drop 에 폴더를 드래그&드롭 → 끝

## 비용이 0원인 이유 / 유료가 될 수 있는 부분

| 항목 | 비용 |
|---|---|
| 호스팅 (위 3곳 모두) | **무료** — 이 정도 규모 사이트는 무료 한도를 넘기 어렵습니다 |
| HTTPS 보안 인증서 | **무료** (자동 적용) |
| 오디션 지원서 | **무료** — 구글폼 링크 사용 (`data.js`의 `auditionForm`) |
| 문의 | **무료** — 이메일 링크 방식 |
| 폰트 (Pretendard) | **무료** — 상업적 이용 가능, CDN으로 불러옴 |
| **나만의 도메인** (예: astera.kr) | **선택 사항, 연 1~3만원** — 원하지 않으면 무료 주소 사용 |

> 도메인은 원할 때 구입해서 Cloudflare/GitHub 설정에 연결만 하면 됩니다.

## 출시 전 체크리스트
- [ ] `data.js`의 이메일, 구글폼 링크, SNS 주소를 실제 값으로 변경
- [ ] 스트리머 정보·사진·방송국 링크 교체 (현재는 예시 데이터)
- [ ] 하단 사업자 정보(`footerInfo`) 작성
- [ ] 사진·일러스트 사용 권리(원작자 허락) 확인
