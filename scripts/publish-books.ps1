param(
    [ValidateSet('all', 'os', 'cn', 'ds')]
    [string]$Book = 'all',
    [string]$Message = '',
    [switch]$SkipBuild
)

$ErrorActionPreference = 'Stop'
$root = 'D:\01-项目\考研加油站'
Set-Location $root

$git = 'C:\Program Files\Git\cmd\git.exe'
$books = @{
    os = @{ src = 'md/2025操作系统';       out = 'public/booktext/os-wd2025'; prefix = 'osw' }
    cn = @{ src = 'md/2025计算机网络';     out = 'public/booktext/cn-wd2025'; prefix = 'cnw' }
    ds = @{ src = 'md/2025数据结构';       out = 'public/booktext/ds-wd2025'; prefix = 'dsw' }
}

$targets = if ($Book -eq 'all') { @($books.os, $books.cn, $books.ds) } else { @($books[$Book]) }

function Invoke-Step([string]$label, [scriptblock]$action) {
    Write-Host "==> $label" -ForegroundColor Cyan
    & $action
    if ($LASTEXITCODE -ne 0) { throw "$label 失败（exit $LASTEXITCODE）" }
}

foreach ($b in $targets) {
    Invoke-Step "拆节 $($b.prefix)" {
        python scripts\sync-book-sections.py --src $b.src --out "$($b.out)/md" --prefix $b.prefix
    }
    Invoke-Step "重抽习题 $($b.prefix)" {
        python scripts\build-book-quiz.py --src $b.src --out "$($b.out)/quiz" --prefix $b.prefix
    }
}

Invoke-Step '数据校验' { npm run validate }
if (-not $SkipBuild) {
    Invoke-Step '本地构建' { npm run build }
}

$paths = @()
foreach ($b in $targets) {
    $paths += $b.src
    $paths += "$($b.out)/md"
    $paths += "$($b.out)/quiz"
}
& $git add -A -- $paths
if ($LASTEXITCODE -ne 0) { throw 'git add 失败' }

& $git diff --cached --quiet
if ($LASTEXITCODE -eq 0) {
    Write-Host '没有可提交的改动，已结束。' -ForegroundColor Yellow
    exit 0
}

$msg = if ($Message) { $Message } else { "content: 书稿同步 $(Get-Date -Format 'yyyy-MM-dd HH:mm')" }
& $git commit -m $msg
if ($LASTEXITCODE -ne 0) { throw 'git commit 失败' }

$env:GIT_SSH_COMMAND = 'C:/Windows/System32/OpenSSH/ssh.exe'
& $git push git@github.com:by-be-young/zhistack.git main
if ($LASTEXITCODE -ne 0) { throw 'git push 失败' }

Write-Host '已推送。GitHub Actions 会自动构建并发布 Pages。' -ForegroundColor Green
