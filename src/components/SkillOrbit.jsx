import React from 'react'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useHubStore } from '../stores/hubStore'
import { FaBug, FaBook, FaCode, FaProjectDiagram, FaTools, FaNetworkWired } from 'react-icons/fa'

const SKILLS = [
  { id: 'browser-automation', name: 'Browser Automation', icon: FaTools, active: true },
  { id: 'web-search', name: 'Web Search', icon: FaNetworkWired, active: true },
  { id: 'hub-ui-builder', name: 'Hub UI Builder', icon: FaCode, active: true },
  { id: 'skill-hunter', name: 'Skill Hunter', icon: FaBook, active: true },
  { id: 'code-review', name: 'Code Review', icon: FaBug, active: false },
  { id: 'workflow', name: 'Workflow', icon: FaProjectDiagram, active: false },
]

export function SkillOrbit() {
  const groupRef = useRef()
  const { theme, activeSkill, selectSkill } = useHubStore()
  const orbitRadius = 2.8

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001

      groupRef.current.children.forEach((child, index) => {
        const time = state.clock.getElapsedTime()
        const float = Math.sin(time + index) * 0.05
        child.position.y = child.position.originalY + float
      })
    }
  })

  return (
    <group ref={groupRef}>
      {SKILLS.map((skill, index) => {
        const angle = (index / SKILLS.length) * Math.PI * 2
        const x = Math.cos(angle) * orbitRadius
        const z = Math.sin(angle) * orbitRadius
        const IconComponent = skill.icon

        return (
          <SkillCard
            key={skill.id}
            skill={skill}
            position={[x, 0, z]}
            orbitRadius={orbitRadius}
            isActive={activeSkill === skill.id}
            onSelect={() => selectSkill(skill.id)}
          />
        >
          <mesh position={[0, 0, 0.1]}>
            <torusGeometry args={[0.3, 0.05, 8, 16]} />
            <meshStandardMaterial
              color={skill.active ? (theme === 'dark' ? '#6366f1' : '#3b82f6') : '#4b5563'}
              emissive={skill.active ? (theme === 'dark' ? '#6366f1' : '#3b82f6') : '#1f2937'}
              emissiveIntensity={0.3}
            />
          </mesh>

          <Html
            position={[0, -0.8, 0]}
            center
            distanceFactor={10}
          >
            <div className={`skill-label ${skill.active ? 'active' : ''}`}>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => selectSkill(skill.id)}
                className="skill-icon-wrapper"
              >
                <IconComponent size={24} />
              </motion.div>
              <span className="skill-name">{skill.name}</span>
            </div>
          </Html>
        </group>
      )
      })}
    </group>
  )
}

function SkillCard({ skill, position, isActive, onSelect, children }) {
  const { theme } = useHubStore()
  const cardRef = useRef()

  return (
    <group position={position}>
      {children}
    </group>
  )
}