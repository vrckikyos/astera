# 소속 크리에이터가 지금 방송 중인지 확인해 live.json 으로 저장합니다.
# GitHub Actions 에서 약 10분마다 자동 실행됩니다 (.github/workflows/update-live.yml).
# 홈페이지는 live.json 을 읽어 크리에이터 사진 오른쪽 위에 LIVE(방송 중: 빨강, 아니면 회색)를 표시합니다.
# 어떤 크리에이터의 상태를 못 읽으면 직전 값을 그대로 유지합니다.

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
$root = Split-Path $PSScriptRoot -Parent
$configPath = Join-Path $root "followers-config.json"
$outPath = Join-Path $root "live.json"

$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"
$headers = @{ "User-Agent" = $ua }

function Get-Json([string]$url) {
  $r = Invoke-WebRequest -Uri $url -Headers $headers -UseBasicParsing -TimeoutSec 20
  $ms = New-Object System.IO.MemoryStream
  $r.RawContentStream.Position = 0
  $r.RawContentStream.CopyTo($ms)
  return ([Text.Encoding]::UTF8.GetString($ms.ToArray()) | ConvertFrom-Json)
}

# SOOP: 방송 중이면 station 정보의 broad 항목이 채워져 있음
function Test-SoopLive([string]$id) {
  $j = Get-Json "https://chapi.sooplive.co.kr/api/$id/station"
  if ($null -eq $j.station) { throw "station 정보 없음" }
  return ($null -ne $j.broad)
}

# 치지직: live-status 의 status 가 OPEN 이면 방송 중
function Test-ChzzkLive([string]$id) {
  $j = Get-Json "https://api.chzzk.naver.com/polling/v2/channels/$id/live-status"
  $status = $j.content.status
  if (-not $status) { throw "status 없음" }
  return ($status -eq "OPEN")
}

$config = Get-Content $configPath -Raw -Encoding UTF8 | ConvertFrom-Json
$prev = @{}
if (Test-Path $outPath) {
  $old = Get-Content $outPath -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($p in $old.creators.PSObject.Properties) { $prev[$p.Name] = $p.Value }
}

$creators = [ordered]@{}
foreach ($c in $config.creators) {
  $live = $false; $url = ""; $ok = $true
  try {
    if ($c.chzzk) {
      $url = "https://chzzk.naver.com/live/$($c.chzzk)"
      if (Test-ChzzkLive $c.chzzk) { $live = $true }
    }
    if ($c.soop) {
      if (Test-SoopLive $c.soop) { $live = $true; $url = "https://play.sooplive.co.kr/$($c.soop)" }
      elseif (-not $url) { $url = "https://play.sooplive.co.kr/$($c.soop)" }
    }
  } catch {
    $ok = $false
    Write-Host "  ! $($c.name): 확인 실패 ($($_.Exception.Message)) - 이전 값 유지"
  }
  if (-not $ok -and $prev.ContainsKey($c.name)) {
    $creators[$c.name] = $prev[$c.name]
  } else {
    $creators[$c.name] = [ordered]@{ live = $live; url = $url }
  }
  Write-Host ("  {0}: {1}" -f $c.name, $(if ($creators[$c.name].live) { "LIVE" } else { "-" }))
}

$out = [ordered]@{ "_설명" = "자동 생성 파일 (scripts/update-live.ps1). 직접 고치지 마세요."; creators = $creators }
$json = $out | ConvertTo-Json -Depth 5
[IO.File]::WriteAllText($outPath, $json + "`n", (New-Object Text.UTF8Encoding $false))
