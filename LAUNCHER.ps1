# Claude Hub Desktop Launcher
# Quick access script for launching your hub interface

param(
    [Parameter(Position=0)]
    [string]$Mode = "web"
)

$ErrorActionPreference = "Stop"

# Colors for output
$Green = "`e[32m"
$Blue = "`e[34m"
$Yellow = "`e[33m"
$Reset = "`e[0m"

Write-Host "${Blue}"
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "    🚀 Claude Hub Desktop Launcher     " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

function Test-Dependencies {
    $hasNode = Get-Command node -ErrorAction SilentlyContinue
    $hasNpm = Get-Command npm -ErrorAction SilentlyContinue
    $hasTauri = Get-Command cargo -ErrorAction SilentlyContinue

    return @{
        Node = $hasNode
        Npm = $hasNpm
        Tauri = $hasTauri
    }
}

function Start-WebHub {
    Write-Host "${Green}Opening Web Hub in browser...${Reset}"
    $htmlPath = ".\hub-with-claude.html"
    if (Test-Path $htmlPath) {
        Start-Process $htmlPath
        Write-Host "${Green}✓ Hub opened successfully!${Reset}"
    } else {
        Write-Host "${Yellow}✗ Hub file not found at: $htmlPath${Reset}"
    }
}

function Start-DesktopHub {
    Write-Host "${Green}Preparing Desktop Hub build...${Reset}"
    $projectPath = ".\social-hub-desktop"

    if (-not (Test-Path "$projectPath\package.json")) {
        Write-Host "${Yellow}✗ Project files not found${Reset}"
        return
    }

    Set-Location $projectPath

    Write-Host "${Green}Installing dependencies...${Reset}"
    npm install

    Write-Host "${Green}Starting development server...${Reset}"
    npm run dev
}

function Build-DesktopApp {
    Write-Host "${Green}Building Desktop App for distribution...${Reset}"
    $projectPath = ".\social-hub-desktop"

    if (-not (Test-Path "$projectPath\package.json")) {
        Write-Host "${Yellow}✗ Project files not found${Reset}"
        return
    }

    Set-Location $projectPath

    Write-Host "${Green}Installing dependencies...${Reset}"
    npm install

    Write-Host "${Green}Building production app...${Reset}"
    npm run build

    Write-Host "${Green}Creating desktop executable...${Reset}"
    npm run tauri-build

    Write-Host "${Green}✓ Build complete!${Reset}"
}

# Main logic
switch ($Mode) {
    "web" { Start-WebHub }
    "dev" { Start-DesktopHub }
    "build" { Build-DesktopApp }
    "all" {
        Start-WebHub
        Write-Host ""
        Build-DesktopApp
    }
    default {
        Write-Host "${Yellow}Usage:${Reset}"
        Write-Host "  .\LAUNCHER.ps1                    # Web hub (default)"
        Write-Host "  .\LAUNCHER.ps1 -Mode web          # Web hub"
        Write-Host "  .\LAUNCHER.ps1 -Mode dev          # Development server"
        Write-Host "  .\LAUNCHER.ps1 -Mode build        # Build desktop app"
        Write-Host "  .\LAUNCHER.ps1 -Mode all          # All modes"
    }
}

Write-Host ""
Write-Host "${Blue}Your Claude Hub is ready!${Reset}"
Write-Host "  User: Salman Kabir (Rex / Supreme Leader)"
Write-Host "  Location: Seoul, South Korea - Sejong University"
Write-Host ""
