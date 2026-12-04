# 소속 크리에이터의 SOOP / 치지직 / 유튜브 팔로워 수를 모아 followers.json 으로 저장합니다.
# GitHub Actions 에서 하루 한 번 자동 실행됩니다 (.github/workflows/update-followers.yml).
# 어떤 숫자를 못 읽으면 직전에 성공한 값을 그대로 유지합니다.

$ErrorActionPreference = "Stop"
$ProgressPreference = "SilentlyContinue"
$root = Split-Path $PSScriptRoot -Parent
$configPath = Join-Path $root "followers-config.json"
$outPath = Join-Path $root "followers.json"

$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36"
$headers = @{ "User-Agent" = $ua; "Accept-Language" = "en-US,en;q=0.9" }

function Get-Text([string]$url) {
  $r = Invoke-WebRequest -Uri $url -Headers $headers -UseBasicParsing -TimeoutSec 30
  $ms = New-Object System.IO.MemoryStream
  $r.RawContentStream.Position = 0
  $r.RawContentStream.CopyTo($ms)
  return [Text.Encoding]::UTF8.GetString($ms.ToArray())
}

function Get-SoopFans([string]$id) {
  $j = Get-Text "https://chapi.sooplive.co.kr/api/$id/station" | ConvertFrom-Json
  return [int64]$j.station.upd.fan_cnt
}

function Get-ChzzkFollowers([string]$id) {
  $j = Get-Text "https://api.chzzk.naver.com/service/v1/channels/$id" | ConvertFrom-Json
  if ($null -eq $j.content.followerCount) { throw "followerCount 없음" }
  return [int64]$j.content.followerCount
}

function Find-YoutubeSubs([string]$html) {
  # 1) 채널 본인 헤더의 metadataParts (추천 채널 목록은 subscriberCountText 를 쓰므로 섞이지 않음)
  $m = [regex]::Match($html, '"metadataParts":\[\{"text":\{"content":"([\d.,]+)\s*([KMB]?)\s+subscribers?"')
  if (-not $m.Success) {
    # 2) 각 pageHeaderViewModel 뒤쪽에서 찾기
    foreach ($hm in [regex]::Matches($html, 'pageHeaderViewModel')) {
      $seg = $html.Substring($hm.Index, [Math]::Min(40000, $html.Length - $hm.Index))
      $m = [regex]::Match($seg, '"content":"([\d.,]+)\s*([KMB]?)\s+subscribers?"')
      if ($m.Success) { break }
    }
  }
  if (-not $m -or -not $m.Success) { return $null }
  $n = [double]::Parse($m.Groups[1].Value.Replace(",", ""), [Globalization.CultureInfo]::InvariantCulture)
  switch ($m.Groups[2].Value) { "K" { $n *= 1e3 } "M" { $n *= 1e6 } "B" { $n *= 1e9 } }
  return [int64][Math]::Round($n)
}

# YouTube API 키(GitHub Secrets 의 YOUTUBE_API_KEY)가 있으면 공식 API로 한 번에 정확히 조회
$script:ytApi = $null
function Get-YoutubeApiCounts([string[]]$ids) {
  $key = $env:YOUTUBE_API_KEY
  if ([string]::IsNullOrWhiteSpace($key) -or $ids.Count -eq 0) { return $null }
  try {
    $j = Get-Text ("https://www.googleapis.com/youtube/v3/channels?part=statistics&maxResults=50&id=" + ($ids -join ",") + "&key=" + $key) | ConvertFrom-Json
    $map = @{}
    foreach ($it in $j.items) { if (-not $it.statistics.hiddenSubscriberCount) { $map[$it.id] = [int64]$it.statistics.subscriberCount } }
    Write-Host ("YouTube API 사용: {0}개 채널 조회" -f $map.Count)
    return $map
  } catch {
    Write-Host ("YouTube API 실패, 페이지 읽기로 대체: {0}" -f $_.Exception.Message)
    return $null
  }
}

function Get-YoutubeSubs([string]$id) {
  if ($script:ytApi -and $script:ytApi.ContainsKey($id)) { return $script:ytApi[$id] }
  # 같은 채널도 요청마다 페이지 구성이 조금씩 달라서, 주소를 바꿔가며 최대 4번 시도
  $urls = @(
    "https://www.youtube.com/channel/$id?hl=en&gl=US",
    "https://www.youtube.com/channel/$id/videos?hl=en&gl=US",
    "https://www.youtube.com/channel/$id/featured?hl=en&gl=US",
    "https://www.youtube.com/channel/$id/about?hl=en&gl=US"
  )
  foreach ($u in $urls) {
    try { $n = Find-YoutubeSubs (Get-Text $u) } catch { $n = $null }
    if ($null -ne $n) { return $n }
    Start-Sleep -Seconds 2
  }
  throw "구독자 수를 찾지 못함 (비공개이거나 페이지 구조 변경)"
}

$config = Get-Content $configPath -Raw -Encoding UTF8 | ConvertFrom-Json
$prev = @{}
if (Test-Path $outPath) {
  (Get-Content $outPath -Raw -Encoding UTF8 | ConvertFrom-Json).creators | ForEach-Object { $prev[$_.name] = $_ }
}

$script:ytApi = Get-YoutubeApiCounts @($config.creators | ForEach-Object { $_.youtube } | Where-Object { $_ })

$fetchers = [ordered]@{ soop = ${function:Get-SoopFans}; chzzk = ${function:Get-ChzzkFollowers}; youtube = ${function:Get-YoutubeSubs} }
$results = @()
$failures = 0
foreach ($c in $config.creators) {
  $row = [ordered]@{ name = $c.name }
  foreach ($p in $fetchers.Keys) {
    $id = $c.$p
    if ([string]::IsNullOrWhiteSpace($id)) { continue }
    try {
      $row[$p] = & $fetchers[$p] $id
      Write-Host ("OK   {0} {1}: {2}" -f $c.name, $p, $row[$p])
    } catch {
      $failures++
      $old = $null
      if ($prev.ContainsKey($c.name)) { $old = $prev[$c.name].$p }
      $row[$p] = $old
      Write-Host ("FAIL {0} {1}: {2} (이전 값 {3} 유지)" -f $c.name, $p, $_.Exception.Message, $old)
    }
  }
  $results += [pscustomobject]$row
}

$sum = { param($p) [int64](($results | ForEach-Object { if ($_.$p) { $_.$p } else { 0 } } | Measure-Object -Sum).Sum) }
$byPlatform = [ordered]@{ soop = (& $sum "soop"); chzzk = (& $sum "chzzk"); youtube = (& $sum "youtube") }
$total = $byPlatform.soop + $byPlatform.chzzk + $byPlatform.youtube

$kst = [DateTime]::UtcNow.AddHours(9)
$out = [ordered]@{
  updatedAt  = $kst.ToString("yyyy-MM-ddTHH:mm:ss+09:00")
  total      = $total
  byPlatform = $byPlatform
  creators   = $results
}
$json = $out | ConvertTo-Json -Depth 5
[IO.File]::WriteAllText($outPath, $json + "`n", (New-Object Text.UTF8Encoding $false))
Write-Host ("총 팔로워 {0} (SOOP {1} / 치지직 {2} / 유튜브 {3}), 실패 {4}건" -f $total, $byPlatform.soop, $byPlatform.chzzk, $byPlatform.youtube, $failures)
