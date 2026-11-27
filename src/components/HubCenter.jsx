import React from 'react'
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useHubStore } from '../stores/hubStore'
import { FaBrain, FaCog, FaUser } from 'react-icons/fa'

export function HubCenter() {
  const hubRef = useRef()
  const { user, theme } = useHubStore()
  const { pulseIntensity } = useHubStore()

  useFrame((state) => {
    if (hubRef.current) {
      hubRef.current.rotation.y += 0.002
      hubRef.current.scale.set(
        1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.02,
        1 + Math.cos(state.clock.getElapsedTime() * 2) * 0.02,
        1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.02
      )
    }
  })

  return (
    <group ref={hubRef}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color={theme === 'dark' ? '#6366f1' : '#3b82f6'}
          roughness={0.1}
          metalness={0.8}
          distortion={0.3}
          distortionStrength={0.5}
        />
        <pointLight
          position={[0, 0, 0]}
          intensity={pulseIntensity}
          distance={5}
          decay={2}
        />
      </mesh>

      <Text
        position={[0, -1.8, 0]}
        fontSize={0.3}
        color={theme === 'dark' ? '#ffffff' : '#1f2937'}
        anchorX="center"
        anchorY="middle"
      >
        {user.name}
      </Text>

      <Text
        position={[0, -2.2, 0]}
        fontSize={0.12}
        color={theme === 'dark' ? '#9ca3af' : '#6b7280'}
        anchorX="center"
        anchorY="middle"
      >
        {user.alias}
      </Text>

      <group position={[0, 1.5, 0]}>
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
        </mesh>
        <Text
          position={[0, -0.3, 0]}
          fontSize={0.08}
          color="#fbbf24"
          anchorX="center"
          anchorY="middle"
        >
          HQ
        </Text>
      </group>
    </group>
  )
}