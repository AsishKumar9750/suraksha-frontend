'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'

function CameraModel() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003
    }
  })

  return (
    <group ref={groupRef}>
      {/* Camera lens */}
      <mesh position={[0, 0, 0.8]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshPhongMaterial color="#00d4ff" emissive="#0088ff" />
      </mesh>

      {/* Camera body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.6, 0.6, 1]} />
        <meshPhongMaterial color="#1a1a2e" />
      </mesh>

      {/* LED indicator */}
      <mesh position={[-0.35, 0.25, 0.5]}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshPhongMaterial color="#ff0055" emissive="#ff0055" />
      </mesh>
    </group>
  )
}

function SmallCamera() {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      <CameraModel />
    </group>
  )
}

export function Camera3D() {
  return (
    <Canvas
      camera={{
        position: [0, 0, 2],
        fov: 50,
      }}
      gl={{
        antialias: true,
        alpha: true,
      }}
    >
      <Environment preset="studio" />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />

      <SmallCamera />
      <OrbitControls autoRotate autoRotateSpeed={2} enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
