# Astera 홈페이지

버추얼 MCN **Astera(아스테라)** 공식 홈페이지입니다. 서버 없이 동작하는 정적 웹사이트(HTML/CSS/JS)라서 **호스팅 비용은 0원**입니다.

| 항목 | 주소 |
|---|---|
| 공개 사이트 | https://vrckikyos.github.io/astera/ |
| GitHub 저장소 | https://github.com/vrckikyos/astera (공개) |
| 자동 작업 실행 기록 | https://github.com/vrckikyos/astera/actions |

---

## 1. 빠르게 시작하기

- **내용 수정**: 거의 모든 글자·링크는 [`data.js`](data.js) 한 파일에 있습니다. 이 파일만 고치면 됩니다.
- **사이트 반영**: 고친 뒤 GitHub에 올리면(`git push`) **1~2분 뒤** 공개 사이트에 반영됩니다.
- **미리보기**: 올리기 전에 이 PC에서 먼저 보려면 아래 명령을 실행한 뒤 브라우저에서 `http://localhost:5173` 으로 접속합니다. 종료는 Ctrl+C입니다.
  ```powershell
  powershell -ExecutionPolicy Bypass -File scripts\serve.ps1
  ```
  `index.html`을 더블클릭해서 열면 일부 기능(누적 팔로워 등)이 동작하지 않으니, 위 방법으로 확인하세요.

---

## 2. 파일 구성

| 파일 / 폴더 | 역할 |
|---|---|
| **`data.js`** | **홈페이지 내용 전부** (회사 정보, 크리에이터, 지원 프로그램, 협업사, 소식, 오디션) |
| `index.html` | 페이지 뼈대. 섹션 제목 아래 안내 문구 일부가 여기에 직접 들어 있음 |
| `style.css` | 디자인 (색상, 배치, 휴대폰 대응) |
| `main.js` | `data.js` 내용을 화면에 그리는 코드 (보통 수정할 필요 없음) |
| `images/` | 로고 (`logo.png` 메인, `logo-mark.png` 별 심볼, `logo-wordmark.png` ASTERA 글자) |
| `images/partners/` | 협업사 로고 |
| `images/streamers/` | 크리에이터 프로필 사진 (현재 비어 있음) |
| `followers-config.json` | 누적 팔로워 집계 대상 (크리에이터별 SOOP·CHZZK·YouTube 채널 ID) |
| `followers.json` | 집계 결과. **자동으로 만들어지는 파일이라 직접 고치지 않습니다** |
| `scripts/update-followers.ps1` | 팔로워 수를 모으는 스크립트 |
| `videos.json` | "Astera의 활동" 영상 목록. **자동으로 만들어지는 파일이라 직접 고치지 않습니다** |
| `scripts/update-videos.ps1` | 유튜브 영상 목록을 모으는 스크립트 |
| `scripts/serve.ps1` | 로컬 미리보기 서버 |
| `scripts/build-single.ps1` | 홈페이지 전체를 HTML 파일 하나(`Astera_홈페이지.html`)로 묶음. 더블클릭으로 열거나 파일로 보낼 때 사용. 팔로워·영상은 만든 시점 기준으로 고정되고, 이 파일은 GitHub에 올리지 않음 |
| `scripts/setup.ps1` | 새 PC 준비 (도구 설치, GitHub 로그인, 사이트 내려받기) |
| `CLAUDE.md` | Claude가 자동으로 읽는 작업 규칙 |
| `.github/workflows/update-followers.yml` | 매일 자정 팔로워 집계와 영상 목록 갱신을 실행하는 자동 작업 설정 |

저장소에 올리지 않는 파일(`.gitignore`): `.claude/`(미리보기 설정), 원본 로고 파일(`astera_logo-01.png`, `HGE_Creator_Logo-…png`).

---

## 3. 내용 수정 방법 (`data.js`)

| 바꾸고 싶은 것 | `data.js`에서 찾을 곳 |
|---|---|
| 회사 소개 문구, 이메일, 오디션 구글폼, SNS 링크, 하단 사업자 정보 | `SITE` |
| 소개 영역 숫자 (소속 크리에이터 수, 활동 플랫폼 수 등) | `STATS` |
| 크리에이터 카드 (이름, 영어 이름, 사진, 소개, 태그, 방송 시간, 방송국 링크) | `STREAMERS` |
| Astera가 제공하는 것 | `SERVICES` |
| 협업사 | `PARTNERS` |
| 새 소식 | `NEWS` (**최신 소식을 맨 위에** 추가) |
| 오디션 지원 자격·절차 | `AUDITION` |

자주 하는 작업:
- **크리에이터 사진 넣기**: 사진을 `images/streamers/`에 넣고 `photo: "images/streamers/파일이름.png"` 로 적습니다. 세로 3:4 비율, 1MB 이하를 권장합니다. 비워두면 이름 첫 글자로 된 기본 이미지가 나옵니다.
- **크리에이터 소개·태그·방송 시간**: 비워두면(`""`, `[]`) 카드에서 자동으로 숨겨집니다.
- **방송국 버튼**: `platforms`에 `{ type: "chzzk", url: "주소" }` 형태로 추가합니다. 사용 가능한 type: `chzzk`, `soop`, `youtube`, `twitch`, `x`, `instagram`, `tiktok`, `cafe`. 크리에이터 필터 탭에는 CHZZK·SOOP(·Twitch)만 나옵니다.
- **협업사 로고**: 로고를 `images/partners/`에 넣고 `logo: "images/partners/파일이름.png"` 를 적습니다. 비워두면 이름 첫 글자가 나옵니다. 정사각형, 흰 배경 또는 투명 배경을 권장합니다.
- **새 소식**: 4개까지 보이고 5번째는 흐리게 반쯤 보이며, 나머지는 목록 안에서 스크롤됩니다(자동).
- **SITE의 `description`** 에는 "기술·디자인·운영·비즈니스"라는 표현이 남아 있습니다. 아바타 제작을 하지 않는다면 다듬을지 검토가 필요합니다.

`index.html`에 직접 들어 있는 문구: 각 섹션 제목, "Astera가 제공하는 것" 아래 안내 문구, 협업사 안내 문구, 문의하기 카드 설명.

---

## 4. 누적 팔로워 자동 집계

소개 영역의 **누적 팔로워** 숫자는 매일 자동으로 바뀝니다.

1. 매일 **00:00(한국 시간)** 에 GitHub Actions가 `scripts/update-followers.ps1`을 실행합니다.
2. `followers-config.json`에 적힌 채널마다 팔로워·구독자 수를 가져옵니다.
   - **SOOP**: 방송국 애청자(즐겨찾기) 수 (`chapi.sooplive.co.kr`)
   - **CHZZK**: 채널 팔로워 수 (`api.chzzk.naver.com`)
   - **YouTube**: 구독자 수. GitHub Secret `YOUTUBE_API_KEY`가 있으면 공식 YouTube Data API를 쓰고, 없거나 실패하면 채널 페이지에서 읽습니다.
3. 합계를 `followers.json`에 저장하고, 봇이 자동으로 커밋하면 사이트가 다시 빌드됩니다.
4. 사이트는 `followers.json`을 읽어 합계와 "YYYY.MM.DD 기준" 문구를 표시합니다. 파일을 못 읽으면 `data.js`의 `STATS` 기본값이 나옵니다.

알아둘 점:
- 어떤 채널을 못 읽은 날에는 그 채널만 **전날 숫자를 유지**합니다. 그래서 합계가 갑자기 줄지 않습니다.
- SOOP·CHZZK는 공식 공개 API가 아니라서, 사이트 구조가 바뀌면 집계가 멈출 수 있습니다. Actions 실행 기록에서 `FAIL` 줄을 확인하세요.
- YouTube는 구독자 수를 반올림해서 공개합니다(예: 4.96K). 그래서 유튜브 쪽 합계는 근사치입니다.
- **크리에이터 추가·변경 시**: `followers-config.json`에 채널 ID를 넣어야 집계에 포함됩니다.
  - SOOP: 방송국 주소 `sooplive.com/station/아이디` 의 아이디
  - CHZZK: `chzzk.naver.com/` 뒤의 32자리 ID
  - YouTube: `UC`로 시작하는 채널 ID (채널 페이지 소스의 `"externalId"` 값)
- **수동 실행**: GitHub 저장소 → Actions → "팔로워 수 갱신" → Run workflow. 또는 `gh workflow run update-followers.yml`.
- **YouTube API 키**: Google Cloud에서 발급한 키입니다. 사용은 YouTube Data API v3로 제한되어 있고, 저장소 Settings → Secrets and variables → Actions에 `YOUTUBE_API_KEY`로 저장되어 있습니다. 키 값은 코드에 넣지 않습니다.
- 공개 저장소에 60일 동안 활동이 없으면 GitHub이 예약 작업을 멈춥니다. 매일 봇이 커밋하므로 보통은 문제가 없지만, 멈추면 Actions 탭에서 다시 켜면 됩니다.

### 유튜브 영상 ("Astera의 활동" 섹션)

맨 아래 **Astera의 활동** 섹션의 영상도 같은 자동 작업에서 매일 함께 갱신됩니다.

1. `scripts/update-videos.ps1`이 YouTube API로 각 채널의 공개 영상을 모읍니다. 퍼가기(임베드)가 막힌 영상과 예정 라이브는 뺍니다.
2. 3분 이하 영상 중 `youtube.com/shorts/…` 주소로 열리는 것은 **숏폼**, 나머지는 **롱폼**으로 나눕니다.
3. 롱폼·숏폼 각각 최신순 최대 150개를 `videos.json`에 저장합니다. 직접 고치지 않습니다.
4. 사이트는 위 줄에 롱폼, 아래 줄에 숏폼을 오른쪽→왼쪽으로 흘려 보여주고, 누르면 페이지 안에서 바로 재생합니다.

- **대상 채널**: 크리에이터 채널은 `followers-config.json`의 `creators`, Astera 공식 채널 등 추가 채널은 `videoChannels`에 있습니다.
- 개수를 바꾸려면 `scripts/update-videos.ps1` 위쪽의 `$maxPerChannel`(채널당), `$maxEach`(롱폼·숏폼 각각)를 고칩니다.
- 영상 섹션 제목·문구는 `index.html`의 `id="videos"` 부분에 있습니다.

---

## 5. 배포 (GitHub Pages)

- 저장소 `main` 브랜치의 최상위 폴더가 그대로 사이트가 됩니다. 별도 빌드 과정은 없습니다.
- 수정 후 올리는 순서:
  ```powershell
  git checkout -- followers.json
  git pull --rebase
  git add -A
  git commit -m "수정 내용"
  git push
  ```
  봇이 매일 `followers.json`을 커밋하기 때문에, **올리기 전에 항상 `git pull --rebase`** 를 먼저 해야 합니다. 로컬에서 미리보기나 집계 스크립트를 돌려 `followers.json`이 바뀌었다면 위처럼 되돌린 뒤 받으세요.
- 반영 확인: `gh api repos/vrckikyos/astera/pages/builds/latest` 의 `status`가 `built`가 되면 반영된 것입니다.
- **브라우저 캐시**: 사이트를 이미 열어 봤던 사람에게는 최대 10분 정도 이전 내용이 보일 수 있습니다(GitHub Pages 기본 동작). 새로고침하면 바로 보입니다.

### 다른 PC나 다른 계정에서 이어서 작업하기

**같은 PC에서 다른 Claude 계정으로 쓰는 경우**: 따로 할 일이 없습니다. Git, GitHub CLI, GitHub 로그인이 모두 이 PC에 그대로 있습니다. Claude에서 이 폴더를 열고 수정할 내용을 말하면 됩니다.

**다른 PC에서 쓰는 경우**: PowerShell에 아래 한 줄을 붙여넣고 실행하면 한 번에 준비됩니다.
```powershell
irm https://raw.githubusercontent.com/vrckikyos/astera/main/scripts/setup.ps1 | iex
```
이 명령(`scripts/setup.ps1`)은 아래 일을 순서대로 하고, 이미 되어 있는 단계는 건너뜁니다.
1. Git과 GitHub CLI가 없으면 설치합니다.
2. GitHub에 로그인되어 있지 않으면 브라우저에서 로그인·승인을 받습니다. 이 단계만 직접 하면 됩니다.
3. 바탕화면의 `Astera homepage` 폴더로 사이트를 내려받습니다. 이미 있으면 최신으로 업데이트합니다.
4. 커밋에 쓸 이름·이메일(GitHub 비공개 주소)과 미리보기 설정을 만듭니다.

그 다음 Claude에서 그 폴더를 열면, Claude가 `CLAUDE.md`와 이 README를 읽고 이어서 작업합니다.

저장소에 올리려면 `vrckikyos` 계정으로 로그인하거나, `vrckikyos`가 저장소 Settings → Collaborators에서 초대한 계정이어야 합니다. 권한이 없으면 스크립트 마지막에 경고가 나옵니다.

팔로워 자동 집계와 YouTube API 키는 GitHub에 저장되어 있어서, PC나 계정이 바뀌어도 그대로 동작합니다.

---

## 6. 비용

| 항목 | 비용 |
|---|---|
| 호스팅 (GitHub Pages), HTTPS | 무료 |
| 팔로워 자동 집계 (GitHub Actions, 공개 저장소) | 무료 |
| YouTube Data API (하루 1회 조회, 무료 한도의 1% 미만) | 무료 |
| 오디션 지원서 (구글폼), 문의 (이메일 링크) | 무료 |
| 폰트 (Pretendard, 상업적 이용 가능) | 무료 |
| 나만의 도메인 (예: astera.kr) | 선택 사항, 연 1~3만원. 구입 후 저장소 Settings → Pages → Custom domain에서 연결 |

---

## 7. 남은 할 일

- [ ] 크리에이터 프로필 사진, 소개, 태그, 방송 시간 넣기
- [ ] 멜리고·팬시티·BB88 Studio 로고 받기 (현재는 이름 첫 글자 표시)
- [ ] `SITE.description`의 "디자인" 표현 검토
- [x] 코멧 유튜브 링크 확인 → "코멧 다시보기" 채널이 코멧 채널이 맞음 (2026-12-04 확인)
