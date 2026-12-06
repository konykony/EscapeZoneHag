param(
    [string]$FfmpegPath = 'ffmpeg'
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$storyboardDir = Join-Path $projectRoot 'img\0505\storyboard'
$outputDir = Join-Path $projectRoot 'video\0505'
$musicPath = Join-Path $projectRoot 'sound\0505\intro-bgm.mp3'
$outputPath = Join-Path $outputDir 'intro.mp4'

$familyImage = Join-Path $storyboardDir 'intro-01-family.png'
$doorImage = Join-Path $storyboardDir 'intro-02-door.png'
$roomImage = Join-Path $storyboardDir 'intro-03-empty-room.png'
foreach ($imagePath in @($familyImage, $doorImage, $roomImage)) {
    if (-not (Test-Path -LiteralPath $imagePath)) {
        throw "Storyboard image missing: $imagePath"
    }
}

New-Item -ItemType Directory -Path $outputDir -Force | Out-Null

$videoFilters = @(
    "[0:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,zoompan=z='min(1+on*0.0004,1.05)':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps=24,trim=duration=4.8,setpts=PTS-STARTPTS,format=yuv420p[v0]"
    "[1:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,zoompan=z='min(1+on*0.0003,1.04)':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps=24,trim=duration=4.8,setpts=PTS-STARTPTS,format=yuv420p[v1]"
    "[2:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,zoompan=z='min(1+on*0.0004,1.05)':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps=24,trim=duration=5.2,setpts=PTS-STARTPTS,format=yuv420p[v2]"
    "[3:v]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setsar=1,zoompan=z='min(1.3+on*0.008,2.2)':x='iw*0.61-iw/zoom/2':y='ih*0.23-ih/zoom/2':d=1:s=1080x1920:fps=24,trim=duration=4.8,setpts=PTS-STARTPTS,format=yuv420p[v3]"
    '[v0][v1]xfade=transition=fade:duration=0.5:offset=4.3[t1]'
    '[t1][v2]xfade=transition=fade:duration=0.5:offset=8.6[t2]'
    '[t2][v3]xfade=transition=fade:duration=0.5:offset=13.3,fade=t=out:st=17.6:d=0.5[v]'
)

$inputArgs = @(
    '-hide_banner', '-y'
    '-loop', '1', '-framerate', '24', '-t', '4.8', '-i', $familyImage
    '-loop', '1', '-framerate', '24', '-t', '4.8', '-i', $doorImage
    '-loop', '1', '-framerate', '24', '-t', '5.2', '-i', $roomImage
    '-loop', '1', '-framerate', '24', '-t', '4.8', '-i', $roomImage
)

$outputArgs = @('-map', '[v]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '24', '-movflags', '+faststart')
if (Test-Path -LiteralPath $musicPath) {
    $inputArgs += @('-stream_loop', '-1', '-i', $musicPath)
    $videoFilters += '[4:a]atrim=duration=18.1,asetpts=PTS-STARTPTS,volume=0.24,afade=t=in:st=0:d=1,afade=t=out:st=16.6:d=1.5[a]'
    $outputArgs += @('-map', '[a]', '-c:a', 'aac', '-b:a', '160k')
}

& $FfmpegPath @inputArgs '-filter_complex' ($videoFilters -join ';') @outputArgs $outputPath
if ($LASTEXITCODE -ne 0) {
    throw "FFmpeg failed with exit code $LASTEXITCODE"
}

Write-Output $outputPath
