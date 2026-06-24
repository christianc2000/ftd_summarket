# Arranca ftd_summarket con Node 20.19+ en Windows.
$ErrorActionPreference = "Stop"

$nodeCandidates = @(
    "C:\Program Files\node-v20.19.4-win-x64",
    "C:\Program Files\nvm\v20.19.4",
    "C:\Program Files\nvm\v20.14.0"
)

$nodeDir = $null
foreach ($candidate in $nodeCandidates) {
    if (Test-Path (Join-Path $candidate "node.exe")) {
        $nodeDir = $candidate
        break
    }
}

if (-not $nodeDir) {
    Write-Host ""
    Write-Host "No se encontró Node 20.19+ en rutas conocidas." -ForegroundColor Red
    Write-Host "Instala Node 20.19.4 con nvm: nvm install 20.19.4 && nvm use 20.19.4"
    Write-Host "Ver INICIO.md"
    Write-Host ""
    exit 1
}

$env:Path = "$nodeDir;" + $env:Path
Set-Location $PSScriptRoot\..

Write-Host "Node: $(node -v)" -ForegroundColor Green
npm run dev
