# 📱 Claude Hub Desktop - Social-Media-Style AI Interface

A professional desktop application with Instagram/Facebook/Pinterest-style UI for controlling Claude Code through an interactive 3D hub interface.

## 🎯 Features

- **Instagram-style Feed** - Masonry grid layout with SkillCards
- **Facebook-style Profile** - Modal overlay with tabs
- **Pinterest-style Navigation** - Sidebar with shortcuts
- **3D Interactive Hub** - Central sphere with orbiting skill cards
- **Native Desktop App** - Built with Tauri (Rust + Web)
- **Real Claude Integration** - Execute /skill commands directly

## 🚀 Quick Start

### Option 1: Open in Browser (No Installation)
```bash
# Simple HTML version - no server needed
open ./hub-with-claude.html
```

### Option 2: Desktop App (Production Ready)
```bash
cd ./social-hub-desktop
npm install
npm run tauri-build
```

### Option 3: Development Server
```bash
cd ./social-hub-desktop
npm install
npm run dev
```

## 📦 Build for Distribution

### Build Desktop App (Windows/Mac/Linux)
```bash
# Development build
npm run tauri dev

# Production build (generates installable .exe/.dmg/.deb)
npm run tauri-build

# Release build with all platforms
npm run tauri-release
```

### Build Web Version
```bash
npm run build
# Output: /dist/index.html
```

## 💻 System Requirements

### For Desktop App:
- **Windows**: 11, 10, or 8.1 (64-bit)
- **macOS**: 10.15+ (Catalina or newer)
- **Linux**: glibc 2.17+
- **Node.js**: 18+
- **Rust**: 1.70+ (for Tauri build)

### For Web Version:
- Modern browser (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
- WebGL 2.0 support

## 🎮 How to Use

### Skills Interface
Click on any SkillCard tile to execute:
- **🛠️ Browser Automation**: Web scraping, form filling
- **🔍 Web Search**: Browse and search the web
- **🎨 Hub UI Builder**: Build your own hub interfaces
- **⚔️ Skill Hunter**: Discover and install new Claude Code skills

### Command Interface
Type commands in the prompt:
```
/skill browser-automation   # Execute browser automation
/skill web-search          # Start web search
/help                      # Show help
/status                    # Show hub status
```

### Profile Access
Click your avatar in the top-right corner to open the profile modal with:
- About tab: User information
- Skills tab: Active skills status
- Settings tab: Theme and preferences

## 🏗️ Project Structure

```
social-hub-desktop/
├── src/
│   ├── components/           # UI components
│   │   ├── Sidebar.jsx       # Instagram-style sidebar
│   │   ├── Header.jsx        # Top navigation bar
│   │   ├── Feed.jsx          # Masonry feed with SkillCards
│   │   ├── SkillCard.jsx     # Individual skill tiles
│   │   └── ProfileModal.jsx  # Facebook-style profile overlay
│   ├── pages/                # Route pages
│   ├── styles/               # CSS styles
│   ├── store/                # Zustand state management
│   ├── App.jsx               # Main app with routes
│   └── main.jsx              # React entry point
├── src-tauri/
│   └── main.rs               # Tauri Rust backend
├── package.json
├── tauri.conf.json
└── vite.config.js
```

## 🔧 Technologies

- **Frontend**: React 18, React Router 6, Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **3D**: React Three Fiber, Three.js
- **State**: Zustand, React Query
- **Desktop**: Tauri (Rust + Web)
- **Icons**: Lucide React, Heroicons

## 🎨 Design System

Inspired by:
- **Instagram** - Clean feed, modal profiles
- **Facebook** - Sidebar navigation, profile overlays  
- **Pinterest** - Masonry grid layouts
- **Modern Apps** - Glassmorphism, smooth animations

## 📱 UI Components

### Sidebar Navigation
- Home • Grid • Stories • Reels • Heart • Messages • Notifications • Settings
- Collapsible design with branding
- Real-time badges for unread counts

### Feed Design
- Masonry grid with variable item heights
- SkillCards with hover animations
- Instagram-style posts with heart/comment/share

### Header
- Search functionality
- Quick access to skills panel
- Profile avatar with dropdown

## 🛠️ Development Commands

```bash
npm run dev                # Start dev server (http://localhost:3001)
npm run build              # Build production web app
npm run preview            # Preview production build
npm run tauri dev          # Run desktop app in dev mode
npm run tauri-build        # Build desktop app
npm run tauri-release      # Build release for all platforms
```

## 🚀 Deployment

### Web Deployment
```bash
npm run build
# Deploy /dist/ to your web server
```

### Desktop Deployment
```bash
# Windows
npm run tauri-build # Generates .msi installer

# macOS
npm run tauri-build # Generates .dmg installer

# Linux
npm run tauri-build # Generates .deb/.rpm packages
```

## 🔐 Security

- Built with Tauri's security model
- No Node.js in production builds
- Secure IPC communication
- Sandboxed webview

## 🎉 Ready to Go!

Your hub is now a professional desktop application ready for distribution as an executable! The interface combines the best of Instagram, Facebook, and Pinterest UX patterns with powerful 3D interactive capabilities for managing Claude Code skills and workflows.

**Open it now:** `./social-hub-desktop/`

Or use the quick browser version: `./hub-with-claude.html`
