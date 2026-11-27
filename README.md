# Claude Hub - Dynamic 3D Interactive Interface

A stunning, interactive 3D digital hub interface built with React Three Fiber, WebGL, and modern web technologies. This hub provides an immersive UI/UX experience for managing Claude Code skills and workflows.

## 🚀 Features

- **3D Immersive Experience** - React Three Fiber with smooth animations
- **Interactive Orbiting Skill Cards** - Click to activate skills
- **Dynamic Theme System** - Light/Dark mode toggle
- **Glassmorphism UI** - Modern transparent effects
- **Responsive Design** - Works on all devices
- **Particle Background** - Animated starfield effect
- **Profile Integration** - Shows user info from HUB_MEMORY.md

## 🏗️ Project Structure

```
hub-ui-builder/
├── src/
│   ├── components/           # 3D scene components
│   │   ├── HubCenter.jsx     # Central hub with user info
│   │   └── SkillOrbit.jsx    # Orbiting skill cards
│   ├── stores/               # Zustand state management
│   │   └── hubStore.js
│   ├── ui/                   # 2D overlay UI
│   │   └── UIOverlay.jsx
│   ├── styles/               # CSS styles
│   └── main.jsx              # App entry point
├── index.html
├── package.json
└── vite.config.js
```

## 📦 Installation

### Prerequisites
- Node.js 18+ or Python 3.8+
- npm or yarn

### Install Dependencies

```bash
cd .
npm install
# or
yarn install
```

## 🚀 Usage

### Development Mode
```bash
npm run dev
```
Opens at http://localhost:3000

### Build for Production
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Desktop Mode (with Tauri)
```bash
# Install Tauri CLI
cargo install tauri-cli

# Build Desktop App
npm run tauri-build
```

## 🎨 Customization

### Adding New Skills
Edit `src/stores/hubStore.js` and add new skill objects:

```javascript
skills: [
  { id: 'new-skill', name: 'New Skill', description: 'Description here' },
  // ...
]
```

### Theme Colors
Modify `src/styles/App.css` to change:
- Primary gradient colors
- Background colors
- Glass effect colors

### Hub Position
Adjust the camera position in `src/App.jsx`:

```javascript
<Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
```

## 🧪 Testing

```bash
npm test
```

## 📚 Built With

- **React 18** - UI library
- **React Three Fiber (R3F)** - 3D engine
- **React Drei** - R3F helpers
- **Framer Motion** - Animations
- **GSAP** - Advanced animations
- **Zustand** - State management
- **Vite** - Build tool
- **Tauri** - Desktop app framework

## 🎯 Use Cases

- Personal AI assistant hub
- Claude Code project dashboard
- Skill management interface
- Multi-agent orchestration control panel
- Real-time analytics visualization
- Interactive documentation center

## 🔧 Troubleshooting

### Black screen on startup
- Ensure WebGL is enabled in browser
- Try different camera position values

### Slow performance
- Reduce particle count in Stars component
- Lower `setPixelRatio` in Canvas

### Skills not orbiting
- Check for console errors
- Verify all dependencies are installed

## 🤝 Contributing

This is the hub interface for your Claude Code environment. Customize it for your specific workflow needs!

## 📄 License

Custom - Built for personal Claude Code hub environment

---

**Ready to launch your dynamic 3D hub!** 🌌
