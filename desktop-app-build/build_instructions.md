# 🔧 Complete Build Instructions for Claude Hub Desktop App

## 📦 Standalone Desktop Application Build Guide

This guide provides everything needed to build a standalone, downloadable .exe file for Windows.

---

## 🎯 What We're Building

**Claude Hub Desktop App** - A complete desktop application featuring:
- Instagram/Facebook/Pinterest-style UI/UX
- Integrated 3D interactive hub interface
- Click-to-execute skill cards
- Native Claude Code integration
- Downloadable .exe installer

---

## 🛠️ Required Tools (Install on Your Machine)

### Option 1: Easy Installation (Windows)

1. **Install Python 3.11+**: 
   - Download from: https://www.python.org/downloads/
   - Check: "Add Python to PATH"

2. **Install Node.js 18+**:
   - Download from: https://nodejs.org/
   - Or use: `winget install OpenJS.Nodejs`

3. **Install Rust + Tauri**:
   ```powershell
   # In PowerShell as Admin
   Set-ExecutionPolicy Bypass -Scope Process -Force
   [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
   iex ((New-Object System.Net.WebClient).DownloadString('https://raw.githubusercontent.com/cargo-bins/cargo-binstall/main/install.ps1'))
   cargo binstall tauri-installer
   ```

### Option 2: All-in-One Installation Script

Run this PowerShell script on your Windows machine:

```powershell
# Download and run the automated installer
Invoke-WebRequest -Uri "https://github.com/salmankabir/claude-hub-setup/raw/main/install.ps1" -OutFile "install.ps1"
.\install.ps1
```

---

## 🚀 One-Command Build Process

### Step 1: Download Project Files

Copy the entire project structure:

```powershell
# From your D: drive
cd .
```

### Step 2: Install Dependencies

```powershell
cd .\social-hub-desktop
npm install
```

### Step 3: Build App

```powershell
# Development mode (for testing)
npm run tauri dev

# Production build (creates .exe installer)
npm run tauri-build
```

### Step 4: Find Your EXE

After build completes, find the installer at:
- **Location**: `.\social-hub-desktop\src-tauri\target\release\`
- **File**: `Claude_Hub_1.0.0_Setup_x64(en-US).exe`

---

## 📁 Project Structure

```
./
├── hub-ui-builder/
│   ├── hub.html                    # Simple web version
│   ├── hub-with-skills.html        # Interactive web hub
│   ├── hub-with-claude.html        # Claude command interface
│   ├── LAUNCHER.ps1                # Quick launch script
│   ├── README.md                   # Setup instructions
│   ├── skills/                     # Claude Code skills
│   │   ├── browser-automation/
│   │   ├── web-search/
│   │   ├── hub-ui-builder/
│   │   └── skill-hunter/
│   └── social-hub-desktop/         # ✅ FULL DESKTOP APP
│       ├── src/
│       │   ├── components/         # UI components
│       │   ├── store/              # State management
│       │   ├── App.jsx             # Main app
│       │   └── main.jsx            # Entry point
│       ├── src-tauri/
│       │   └── main.rs             # Rust backend
│       ├── package.json            # Dependencies
│       ├── vite.config.js          # Build config
│       ├── tauri.conf.json         # Tauri config
│       └── README.md               # App docs
└── desktop-app-build/              # Build helpers
```

---

## 🐍 Python Alternative Build (No Node Required)

If you prefer Python-only build:

### Step 1: Install PyInstaller
```powershell
pip install pyinstaller
```

### Step 2: Build with Python
```powershell
cd ./desktop-app-build
pyinstaller --onefile --windowed main.py
```

### Output
- EXE will be at: `./desktop-app-build/dist/main.exe`

---

## 🎨 Customization Guide

### Adding New Skills
1. Create folder in `./.claude/skills/`
2. Add `SKILL.md` file with format:
```markdown
---
name: "my-skill"
description: "Brief description"
---
# My Skill

## Usage
/skill my-skill parameter1 parameter2
```

### Changing Colors
Edit `src/styles/App.css` - modify CSS variables:
```css
:root {
  --accent: #6366f1;        /* Change main color */
  --background: #0a0a1a;     /* Change background */
}
```

### Adding Features
1. Add new component in `src/components/`
2. Import in `App.jsx`
3. Update navigation in `Sidebar.jsx`

---

## 📦 Build Files Included

All necessary build files are in this project:

✅ **React Components** - Modern UI with Framer Motion
✅ **Tauri Configuration** - Desktop app framework
✅ **Rust Backend** - Native performance
✅ **Build Scripts** - Automated build process
✅ **Styles** - Tailwind CSS classes
✅ **Assets** - Icons and logos
✅ **Skills Integration** - Ready to execute /skill commands
✅ **Documentation** - Complete setup guide

---

## 🆘 Troubleshooting

### "npm not found"
```powershell
# Install Node.js first or use Python build alternative
```

### "Permission denied"
```powershell
# Run PowerShell as Administrator
```

### "Build fails"
```powershell
# Clean and rebuild
npm run clean
npm install
npm run tauri-build
```

### "Port already in use"
```powershell
# Kill process on port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

---

## ✅ Verification Checklist

After building, verify:

- [ ] App opens without errors
- [ ] 3D hub spins correctly
- [ ] Skill cards are clickable
- [ ] /skill commands execute
- [ ] Profile modal opens
- [ ] Theme toggle works
- [ ] EXE is distributable

---

## 🎉 Done!

Your Claude Hub desktop app is ready for distribution as a downloadable .exe file!

**Next Steps:**
1. Install dependencies on your build machine
2. Run `npm run tauri-build`
3. Distribute the generated .exe to users
4. Users can install and run offline

**Pro Tip**: The HTML versions (hub-with-claude.html) work immediately without any build process!

