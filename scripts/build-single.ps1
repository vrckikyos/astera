# 홈페이지 전체를 HTML 파일 하나로 묶습니다 (더블클릭으로 열거나, 파일로 보내기용).
# 사용법: powershell -ExecutionPolicy Bypass -File scripts\build-single.ps1
# 결과: 저장소 폴더의 Astera_홈페이지.html (GitHub에는 올리지 않음, .gitignore)
#  - 디자인·내용·로고·팔로워 수·영상 목록이 모두 파일 안에 들어갑니다.
#  - 팔로워 수와 영상 목록은 "만든 시점" 기준으로 고정됩니다. 최신으로 바꾸려면 다시 실행하세요.
#  - 글꼴, 유튜브 썸네일, 영상 재생은 인터넷이 연결되어 있어야 보입니다.

$ErrorActionPreference = "Stop"
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root "Astera_홈페이지.html"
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

function Set-Part([string]$html, [string]$find, [string]$with) {
  if (-not $html.Contains($find)) { throw "index.html 에서 찾지 못함: $find" }
  return $html.Replace($find, $with)
}

# followers.json / videos.json 을 파일 안에 넣고, 사이트가 이 파일들을 불러올 때 대신 돌려줌
$parts = @()
foreach ($f in "followers.json", "videos.json") {
  $p = Join-Path $root $f
  if (Test-Path $p) { $parts += ('"' + $f + '":' + (Read-Text $f).Trim()) }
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

$html = Read-Text "index.html"
$html = $html.Replace('content="images/logo.png"', ('content="' + $siteUrl + 'images/logo.png"'))  # 링크 미리보기 이미지는 공개 사이트 주소로
$html = Add-Images $html
$html = Set-Part $html '<link rel="stylesheet" href="style.css" />' ("<style>`n" + (Add-Images (Read-Text "style.css")) + "`n</style>")
$html = Set-Part $html '<script src="data.js"></script>' ("<script>`n" + (Protect-Script $embedJs) + "`n</script>`n  <script>`n" + (Protect-Script (Add-Images (Read-Text "data.js"))) + "`n</script>")
$html = Set-Part $html '<script src="main.js"></script>' ("<script>`n" + (Protect-Script (Read-Text "main.js")) + "`n</script>")
$stamp = [DateTime]::UtcNow.AddHours(9).ToString("yyyy-MM-dd HH:mm")
$html = $html.Replace("<head>", "<head>`n  <!-- Astera 홈페이지 단일 파일 ($stamp KST 생성, 원본: $siteUrl) -->")

[IO.File]::WriteAllText($out, $html, (New-Object Text.UTF8Encoding $false))
Write-Host ("만들었습니다: {0} ({1:N0} KB)" -f $out, ((Get-Item $out).Length / 1KB))
