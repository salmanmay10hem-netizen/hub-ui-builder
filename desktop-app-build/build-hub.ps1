# Claude Hub Desktop App - PowerShell Build Script
# Run this to create your standalone .exe file

param(
    [switch]$Build,
    [switch]$Test,
    [switch]$Help
)

# Colors
$Green = "`e[32m"
$Blue = "`e[34m"
$Yellow = "`e[33m"
$Red = "`e[31m"
$Reset = "`e[0m"

# Functions
function Write-Header {
    Write-Host ""
    Write-Host "$Blue$(='=' * 60)$Reset"
    Write-Host "$Blue$args$Reset"
    Write-Host "$Blue$(='=' * 60)$Reset"
    Write-Host ""
}

function Test-Command {
    param($cmd)
    $null -ne (Get-Command $cmd -ErrorAction SilentlyContinue)
}

function Install-PyInstaller {
    Write-Host "$Yellow📦 Installing PyInstaller...$Reset"
    pip install pyinstaller requests --quiet
    if ($LASTEXITCODE -eq 0) {
        Write-Host "$Green✅ PyInstaller installed!$(Reset)"
        return $true
    } else {
        Write-Host "$Red❌ Installation failed!$(Reset)"
        return $false
    }
}

function Build-Exe {
    $scriptDir = Split-Path $MyInvocation.MyCommand.Path
    Set-Location $scriptDir

    Write-Header "🏗️ Building Claude Hub Desktop App"

    # Check Python
    if (-not (Test-Command "python")) {
        Write-Host "$Red❌ Python not found in PATH!$(Reset)"
        Write-Host "$YellowDownload from: https://www.python.org/downloads/$(Reset)"
        exit 1
    }
    Write-Host "$Green✅ Python: $(python --version)$(Reset)"

    # Install PyInstaller
    if (-not (Test-Command "pyinstaller")) {
        if (-not (Install-PyInstaller)) { exit 1 }
    }

    # Create HTML
    Write-Host "$Yellow📝 Creating HTML interface...$Reset"
    python create_html.py

    # Build
    Write-Host "$Yellow🔨 Building executable...$Reset"
    pyinstaller --onefile --windowed --name="Claude Hub" --add-data="index.html;." launcher.py

    # Check result
    $exePath = "$scriptDir\dist\Claude Hub.exe"
    if (Test-Path $exePath) {
        Write-Header "✅ BUILD SUCCESSFUL!"
        Write-Host "$Green📂 Executable: $exePath$(Reset)"
        Write-Host "$Green📦 To distribute: Copy the .exe file!$(Reset)"
        Write-Host ""

        # Open dist folder
        explorer $scriptDir\dist
        return $true
    } else {
        Write-Host "$Red❌ Build failed! Check output above.$(Reset)"
        return $false
    }
}

function Test-Hub {
    $htmlPath = ".\hub-with-claude.html"
    if (Test-Path $htmlPath) {
        Write-Host "$Green🚀 Opening Hub in browser...$(Reset)"
        Start-Process $htmlPath
    } else {
        Write-Host "$Red❌ Hub file not found: $htmlPath$(Reset)"
    }
}

function Show-Help {
    Write-Host "Claude Hub Desktop App - Build Script"
    Write-Host ""
    Write-Host "Usage:"
    Write-Host "  .\build-hub.ps1              # Build the .exe file"
    Write-Host "  .\build-hub.ps1 -Test        # Open hub for testing"
    Write-Host "  .\build-hub.ps1 -Help        # Show this help"
    Write-Host ""
    Write-Host "Output:"
    Write-Host "  dist\Claude Hub.exe          # Standalone executable"
}

# Main execution
if ($Help) { Show-Help; exit 0 }
if ($Test) { Test-Hub; exit 0 }

Write-Header "🚀 Claude Hub Desktop App Builder"

if ($Build -or $PSBoundCommands.Count -eq 0) {
    $success = Build-Exe
    if ($success) {
        Write-Host ""
        Write-Header "🎉 Ready to Distribute!"
        Write-Host "✅ Copy: dist\Claude Hub.exe"
        Write-Host "✅ Distribute to users - double-click to run!"
    }
}

Write-Host ""
Write-Host "$GreenThank you for building Claude Hub!$(Reset)"
