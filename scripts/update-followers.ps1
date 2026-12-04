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

function Get-YoutubeSubs([string]$id) {
  $html = Get-Text "https://www.youtube.com/channel/$id"
  # 채널 본인의 헤더(마지막 pageHeaderViewModel) 안의 구독자 수만 읽음
  $i = $html.LastIndexOf('pageHeaderViewModel')
  if ($i -lt 0) { throw "헤더를 찾지 못함" }
  $seg = $html.Substring($i, [Math]::Min(20000, $html.Length - $i))
  $m = [regex]::Match($seg, '"content":"([\d.,]+)\s*([KMB]?)\s+subscribers?"')
  if (-not $m.Success) { throw "구독자 수 없음 (비공개일 수 있음)" }
  $n = [double]::Parse($m.Groups[1].Value.Replace(",", ""), [Globalization.CultureInfo]::InvariantCulture)
  switch ($m.Groups[2].Value) { "K" { $n *= 1e3 } "M" { $n *= 1e6 } "B" { $n *= 1e9 } }
  return [int64][Math]::Round($n)
}

$config = Get-Content $configPath -Raw -Encoding UTF8 | ConvertFrom-Json
$prev = @{}
if (Test-Path $outPath) {
  (Get-Content $outPath -Raw -Encoding UTF8 | ConvertFrom-Json).creators | ForEach-Object { $prev[$_.name] = $_ }
}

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
