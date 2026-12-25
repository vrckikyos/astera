# Astera 홈페이지 — 작업 규칙

전체 설명은 README.md를 먼저 읽을 것. 사용자는 한국어로 소통하며 비개발자이므로 설명도 한국어로, 쉽게.

- 정적 사이트(GitHub Pages, repo `vrckikyos/astera`, `main` 루트). 공개 주소: https://www.asteramcn.com/ (가비아 도메인, 옛 주소 https://vrckikyos.github.io/astera/ 는 자동으로 넘어옴). 저장소의 `CNAME` 파일은 지우지 않는다.
- 내용 수정은 대부분 `data.js`. 수정 후에는 커밋·푸시하고, Pages 빌드가 `built` 될 때까지 기다린 뒤 공개 주소에서 실제로 확인한다.
- 푸시 전 반드시 `git checkout -- followers.json; git pull --rebase` (봇이 매일 `followers.json`을 커밋함). `followers.json`은 직접 편집하지 않는다.
- 이 PC에는 Python/Node가 없다. 미리보기는 `scripts/serve.ps1`(포트 5173), 스크립트는 Windows PowerShell 5.1과 GitHub의 pwsh 둘 다에서 돌아야 한다.
- 한글이 들어간 `.ps1` 파일은 **UTF-8 BOM**으로 저장해야 PowerShell 5.1이 깨지지 않는다.
- PowerShell 도구에서 git/gh가 안 잡히면 먼저 `$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")`.
- 사용자가 준 링크·이름은 열어서 확인하고, 오타나 불일치가 의심되면 적용 전후로 알려준다.
- 큰 디자인 변경은 공개 사이트에 올리기 전에 로컬 미리보기로 먼저 보여주고 승인받는다.
- YouTube API 키는 GitHub Secret `YOUTUBE_API_KEY`에만 있다. 키 값을 코드·채팅에 넣지 않는다.
- 노래: 직접 넣는 곡은 `data.js`의 `SONGS`, 자동으로 찾은 곡은 봇이 만드는 `songs.json`(매일 00시 영상 갱신 직후 `scripts/update-songs.py`가 Claude로 판단, Secret `ANTHROPIC_API_KEY` 필요). `songs.json`은 직접 편집하지 않되, 잘못 들어간 곡은 `songs`에서 빼고 id를 `checked`에 남긴다.
