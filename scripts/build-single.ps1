# 홈페이지 전체를 HTML 파일 하나로 묶습니다 (더블클릭으로 열거나, 파일로 보내기용).
# 사용법:
#   powershell -ExecutionPolicy Bypass -File scripts\build-single.ps1           → Astera_홈페이지.html (실제 내용 그대로)
#   powershell -ExecutionPolicy Bypass -File scripts\build-single.ps1 -Sample   → Astera_홈페이지_샘플.html (실제 정보를 지운 샘플)
# 결과 파일은 저장소 폴더에 생기며 GitHub에는 올리지 않습니다(.gitignore).
#  - 디자인·내용·로고·팔로워 수·영상 목록이 모두 파일 안에 들어갑니다.
#  - 팔로워 수와 영상 목록은 "만든 시점" 기준으로 고정됩니다. 최신으로 바꾸려면 다시 실행하세요.
#  - 글꼴, 유튜브 썸네일, 영상 재생은 인터넷이 연결되어 있어야 보입니다.
#
# 샘플(-Sample)에서 바뀌는 것 — 화면에서만 가리는 게 아니라 파일 안의 실제 정보 자체를 지웁니다:
#  - 크리에이터 이름 → 스트리머 A, B, C … / 방송국·SNS·오디션 등 모든 링크 → 눌러도 이동하지 않음
#  - 하단 대표 이름·사업자등록번호·주소 삭제
#  - 새 소식, 협업사, 메일 주소, 유튜브 영상 → 가짜 내용으로 바꾸고 흐리게 가림 (클릭 불가)
#  - 크리에이터 사진 → 기본 이미지(별 + A, B …)
#  - 로고와 나머지 소개 문구는 그대로

#  - -FakeName "Stellar" 를 같이 주면 회사 이름 Astera 와 로고까지 가상 이름 · 글자 로고로 바꿈 (수업 제출용)
#    예) build-single.ps1 -Sample -FakeName "Stellar" -FakeNameKo "스텔라"

param([switch]$Sample, [string]$FakeName = "", [string]$FakeNameKo = "")

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root $(if ($Sample -and $FakeName) { "${FakeName}_홈페이지_샘플.html" } elseif ($Sample) { "Astera_홈페이지_샘플.html" } else { "Astera_홈페이지.html" })
$siteUrl = "https://vrckikyos.github.io/astera/"

function Read-Text([string]$name) { [IO.File]::ReadAllText((Join-Path $root $name), [Text.Encoding]::UTF8) }

# images/... 경로를 파일 안에 그림 데이터(data:)로 바꿔 넣기
$mime = @{ ".png" = "image/png"; ".jpg" = "image/jpeg"; ".jpeg" = "image/jpeg"; ".webp" = "image/webp"; ".svg" = "image/svg+xml"; ".gif" = "image/gif" }
function Add-Images([string]$s) {
  return [regex]::Replace($s, 'images/[A-Za-z0-9_./-]+\.(png|jpe?g|webp|svg|gif)', {
    param($m)
    $p = Join-Path $root ($m.Value -replace '/', '\')
    if (Test-Path $p -PathType Leaf) {
      "data:" + $mime[[IO.Path]::GetExtension($p).ToLower()] + ";base64," + [Convert]::ToBase64String([IO.File]::ReadAllBytes($p))
    } else { $m.Value }
  })
}
# <script> 안에 "</" 가 있으면 브라우저가 스크립트 끝으로 착각하므로 "<\/" 로 바꿈 (자바스크립트에서는 같은 뜻)
function Protect-Script([string]$s) { return $s.Replace("</", "<\/") }

function Set-Part([string]$text, [string]$find, [string]$with) {
  if (-not $text.Contains($find)) { throw "찾지 못함: $find" }
  return $text.Replace($find, $with)
}

$html = Read-Text "index.html"
$css = Read-Text "style.css"
$dataJs = Read-Text "data.js"
$mainJs = Read-Text "main.js"
$json = @{}
foreach ($f in "followers.json", "videos.json") {
  if (Test-Path (Join-Path $root $f)) { $json[$f] = (Read-Text $f) | ConvertFrom-Json }
}
$extraCss = ""
$afterJs = ""

if ($Sample) {
  # ---------- data.js 에서 실제 정보 지우기 ----------
  # 배열 하나(const 이름 = [ ... ];)만 골라서 바꾸기
  function Edit-Block([string]$s, [string]$start, [scriptblock]$fn) {
    $i = $s.IndexOf($start); if ($i -lt 0) { throw "data.js 에서 찾지 못함: $start" }
    $j = $s.IndexOf("`n];", $i)
    return $s.Substring(0, $i) + (& $fn $s.Substring($i, $j - $i)) + $s.Substring($j)
  }
  # 같은 항목을 차례로 A, B, C … 로 바꾸기
  function Set-Letters([string]$block, [string]$field, [string]$prefix) {
    $script:k = 0
    return [regex]::Replace($block, "(?m)^(\s*$field\s*:\s*)""[^""]*""", {
      param($m) $l = [char](65 + $script:k); $script:k++; $m.Groups[1].Value + '"' + $prefix + $l + '"'
    })
  }
  $dataJs = Edit-Block $dataJs "const STREAMERS = [" { param($b)
    $b = Set-Letters $b "name" "스트리머 "
    $b = Set-Letters $b "nameEn" "Streamer "
    [regex]::Replace($b, '(?m)^(\s*photo\s*:\s*)"[^"]*"', '$1""')   # 사진 → 기본 이미지
  }
  $dataJs = Edit-Block $dataJs "const PARTNERS = [" { param($b)
    $b = Set-Letters $b "name" "협업사 "
    $b = [regex]::Replace($b, '(?m)^(\s*category\s*:\s*)"[^"]*"', '$1"협업 분야"')
    [regex]::Replace($b, '(?m)^\s*logo(Fill)?\s*:.*\r?\n', '')
  }
  $dataJs = Edit-Block $dataJs "const NEWS = [" { param($b) [regex]::Replace($b, 'title:\s*"[^"]*"', 'title: "새 소식 제목이 들어갑니다"') }
  $dataJs = [regex]::Replace($dataJs, 'footerInfo:\s*"[^"]*"', 'footerInfo: ""')
  $dataJs = [regex]::Replace($dataJs, 'https?://[^"]+', '#')                                  # 모든 링크
  $dataJs = [regex]::Replace($dataJs, '[\w.+-]+@[\w-]+(\.[\w-]+)+', 'example@example.com')   # 메일 주소
  $dataJs = [regex]::Replace($dataJs, '(?m)(?<=[,{\[]) *//.*$', '')                          # 줄 끝 메모(채널 이름 등)

  # 기본 이미지의 큰 글자: 이름 첫 글자(전부 "스") 대신 끝 글자(A, B …)
  $mainJs = Set-Part $mainJs 'const initial = esc(name.charAt(0));' 'const initial = esc(name.slice(-1));'
  # 가짜 영상 카드는 썸네일을 불러오지 않음
  $mainJs = Set-Part $mainJs '<img src="https://i.ytimg.com/vi/' '<img data-src="https://i.ytimg.com/vi/'

  # ---------- 팔로워: 합계만 남기고 크리에이터별 숫자는 지움 ----------
  if ($json["followers.json"]) { $json["followers.json"] = [ordered]@{ updatedAt = $json["followers.json"].updatedAt; total = $json["followers.json"].total } }

  # ---------- 영상: 실제 영상 정보 대신 가짜 카드 (가려서 보여줌) ----------
  if ($json["videos.json"]) {
    $v = @($json["videos.json"].videos)
    $fake = @()
    foreach ($kind in $false, $true) {
      $list = @($v | Where-Object { [bool]$_.short -eq $kind } | Select-Object -First 16)
      foreach ($x in $list) { $fake += [ordered]@{ id = ""; title = "영상 제목이 들어갑니다"; channel = "스트리머"; short = $kind; publishedAt = $x.publishedAt } }
    }
    $json["videos.json"] = [ordered]@{ updatedAt = $json["videos.json"].updatedAt; videos = $fake }
  }

  # 링크 미리보기용 정보·원본 주소 지우기
  $html = [regex]::Replace($html, '(?m)^\s*<meta property="og:image"[^\n]*\n', '')

  # ---------- 회사 이름 · 로고를 가상 값으로 (-FakeName) ----------
  if ($FakeName) {
    $up = $FakeName.ToUpper()
    $ko = $(if ($FakeNameKo) { $FakeNameKo } else { $FakeName })
    # 로고 그림 → 글자 로고 (헤더 · 푸터 · 히어로), 파비콘 삭제
    $html = [regex]::Replace($html, '(?m)^\s*<link rel="icon"[^\n]*\n', '')
    $html = [regex]::Replace($html, '<img src="images/logo-mark\.png"[^>]*/>', '<span class="fake-mark" aria-hidden="true">✦</span>')
    $html = [regex]::Replace($html, '<img src="images/logo-wordmark\.png"[^>]*/>', ('<span class="fake-wordmark">' + $up + '</span>'))
    $html = [regex]::Replace($html, '<img src="images/logo\.png"[^>]*/>', ('<span class="fake-hero-logo"><span class="fake-hero-star" aria-hidden="true">✦</span><span class="fake-hero-name">' + $up + '</span><span class="fake-hero-sub">VIRTUAL ENTERTAINMENT</span></span>'))
    foreach ($pair in @(@("Astera", $FakeName), @("ASTERA", $up), @("아스테라", $ko))) {
      $html = $html.Replace($pair[0], $pair[1]); $dataJs = $dataJs.Replace($pair[0], $pair[1]); $mainJs = $mainJs.Replace($pair[0], $pair[1])
    }
    $extraCss += @'

/* ===== 샘플: 가상 회사 글자 로고 ===== */
.fake-mark { font-size: 1.6rem; line-height: 1; color: var(--sky); text-shadow: 0 0 12px rgba(151, 202, 245, 0.6); }
.fake-wordmark { font-weight: 800; font-size: 1.15rem; letter-spacing: 0.22em;
  background: linear-gradient(90deg, var(--sky), var(--lav)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.fake-hero-logo { display: inline-flex; flex-direction: column; align-items: center; gap: 10px; line-height: 1.1;
  animation: float 6s ease-in-out infinite; filter: drop-shadow(0 0 28px rgba(151, 202, 245, 0.35)); }
.fake-hero-star { font-size: clamp(4rem, 12vw, 7rem); color: var(--sky); text-shadow: 0 0 30px rgba(193, 155, 248, 0.6); }
.fake-hero-name { font-size: clamp(2.6rem, 8vw, 4.6rem); font-weight: 800; letter-spacing: 0.18em;
  background: linear-gradient(90deg, var(--sky), var(--peri), var(--lav)); -webkit-background-clip: text; background-clip: text; color: transparent; }
.fake-hero-sub { font-size: clamp(0.75rem, 1.6vw, 1rem); font-weight: 600; letter-spacing: 0.3em; color: var(--peri); }
@media (prefers-reduced-motion: reduce) { .fake-hero-logo { animation: none; } }
'@
  }

  # ---------- 가림 처리 ----------
  $extraCss += @'

/* ===== 샘플: 가린 영역 ===== */
.sample-mask { position: relative; }
.sample-mask > * { filter: blur(9px); opacity: 0.7; user-select: none; }
.sample-mask::after { content: "샘플에서는 가려진 영역입니다"; position: absolute; inset: 0; display: grid; place-items: center;
  font-weight: 700; font-size: 0.95rem; color: #fff; letter-spacing: 0.02em; text-shadow: 0 2px 12px rgba(0, 0, 0, 0.8); z-index: 2; }
.sample-blur { filter: blur(6px); user-select: none; }
.video-thumb img { display: none; }   /* 가짜 영상이라 썸네일 없음 */
'@
  $afterJs = @'
// 샘플: 가린 영역은 클릭·키보드 이동 불가, 모든 바깥 링크는 눌러도 이동하지 않음
(function () {
  ["#newsList", "#partnersGrid", "#videoRows"].forEach(function (s) {
    var el = document.querySelector(s); if (el) { el.classList.add("sample-mask"); el.inert = true; }
  });
  document.querySelectorAll(".contact .mail").forEach(function (el) { el.classList.add("sample-blur"); el.inert = true; });
  function lock() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      if (h === "#" || h.charAt(0) !== "#") {
        a.setAttribute("href", "javascript:void(0)"); a.removeAttribute("target"); a.setAttribute("aria-disabled", "true"); a.style.cursor = "default";
      }
    });
  }
  lock();
  window.addEventListener("load", lock);
})();
'@
}

# followers.json / videos.json 을 파일 안에 넣고, 사이트가 이 파일들을 불러올 때 대신 돌려줌
$parts = @()
foreach ($f in "followers.json", "videos.json") {
  if ($json[$f]) { $parts += ('"' + $f + '":' + ($json[$f] | ConvertTo-Json -Depth 6 -Compress)) }
}
$embedJs = "window.__EMBED__={" + ($parts -join ",") + "};`n" + @'
(function () {
  var orig = window.fetch;
  window.fetch = function (url) {
    var key = String(url).split("?")[0];
    if (window.__EMBED__ && Object.prototype.hasOwnProperty.call(window.__EMBED__, key)) {
      return Promise.resolve(new Response(JSON.stringify(window.__EMBED__[key]), { headers: { "Content-Type": "application/json" } }));
    }
    return orig.apply(this, arguments);
  };
})();
'@

if (-not $Sample) { $html = $html.Replace('content="images/logo.png"', ('content="' + $siteUrl + 'images/logo.png"')) }  # 링크 미리보기 이미지는 공개 사이트 주소로
$html = Add-Images $html
$html = Set-Part $html '<link rel="stylesheet" href="style.css" />' ("<style>`n" + (Add-Images $css) + $extraCss + "`n</style>")
$html = Set-Part $html '<script src="data.js"></script>' ("<script>`n" + (Protect-Script $embedJs) + "`n</script>`n  <script>`n" + (Protect-Script (Add-Images $dataJs)) + "`n</script>")
$html = Set-Part $html '<script src="main.js"></script>' ("<script>`n" + (Protect-Script $mainJs) + "`n</script>" + $(if ($afterJs) { "`n  <script>`n" + (Protect-Script $afterJs) + "`n</script>" } else { "" }))
$stamp = [DateTime]::UtcNow.AddHours(9).ToString("yyyy-MM-dd HH:mm")
$note = if ($Sample -and $FakeName) { "$FakeName 홈페이지 샘플 ($stamp KST 생성)" } elseif ($Sample) { "Astera 홈페이지 샘플 ($stamp KST 생성)" } else { "Astera 홈페이지 단일 파일 ($stamp KST 생성, 원본: $siteUrl)" }
$html = $html.Replace("<head>", "<head>`n  <!-- $note -->")

[IO.File]::WriteAllText($out, $html, (New-Object Text.UTF8Encoding $false))
Write-Host ("만들었습니다: {0} ({1:N0} KB)" -f $out, ((Get-Item $out).Length / 1KB))
