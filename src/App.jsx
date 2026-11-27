import React from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Stars, Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { HubCenter } from './components/HubCenter'
import { SkillOrbit } from './components/SkillOrbit'
import { UIOverlay } from './ui/UIOverlay'
import { useHubStore } from './stores/hubStore'
import './styles/App.css'

function App() {
  const { initialized, initializeHub, toggleTheme } = useHubStore()

  React.useEffect(() => {
    if (!initialized) {
      initializeHub()
    }
  }, [initialized, initializeHub])

  return (
    <div className="app-container">
      <div className="background-effects">
        <motion.div
          className="particles"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        className="canvas"
        onCreated={({ gl }) => {
          gl.antialias = true
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        }}
      >
        <color attach="background" args={['#0a0a1a']} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />

        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          brightness={0.5}
        />

        <Environment preset="dusk" />
        <HubCenter />
        <SkillOrbit />

        <OrbitControls
          enableZoom={true}
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={0}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>

      <UIOverlay />

      <div className="ui-overlay">
        <Html center>
          <div className="theme-toggle">
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {useHubStore.getState().theme === 'dark' ? '☀️' : '🌙'}
            </motion.button>
          </div>
        </Html>
      </div>
    </div>
  )
}

export default App