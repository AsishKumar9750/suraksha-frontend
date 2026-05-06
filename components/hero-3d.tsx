'use client'

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import Link from 'next/link'

function SecurityCube() {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <boxGeometry args={[2.5, 2.5, 2.5]} />
      <meshPhongMaterial
        color="#00d4ff"
        emissive="#0088ff"
        wireframe
        transparent
        opacity={0.7}
      />
    </mesh>
  )
}

function SecuritySphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.002
      meshRef.current.rotation.z += 0.003
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 3, -2]}>
      <sphereGeometry args={[1.5, 32, 32]} />
      <meshPhongMaterial
        color="#ff0055"
        emissive="#ff3366"
        wireframe
        transparent
        opacity={0.5}
      />
    </mesh>
  )
}

function FloatingOrb() {
  const meshRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 1 - 2
      meshRef.current.rotation.y += 0.01
    }
  })

  return (
    <mesh ref={meshRef} position={[-3.5, -2, -1]}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshPhongMaterial
        color="#00ff88"
        emissive="#00cc66"
        wireframe
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <Environment preset="studio" />
      <ambientLight intensity={0.6} />
      <pointLight position={[15, 15, 15]} intensity={1.2} />
      <pointLight position={[-15, -15, -10]} intensity={0.8} color="#00d4ff" />
      <pointLight position={[10, -10, 5]} intensity={0.6} color="#ff0055" />

      <SecurityCube />
      <SecuritySphere />
      <FloatingOrb />

      <OrbitControls autoRotate autoRotateSpeed={0.8} enableZoom={false} enablePan={false} />
    </>
  )
}

export function Hero3D() {
  return (
    <div className="w-full h-screen relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <Canvas
        camera={{
          position: [0, 0, 10],
          fov: 45,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <Scene />
      </Canvas>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="text-center space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300">
              SURAKSHA
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-300 font-light drop-shadow-lg max-w-2xl">
            Intelligent AI-Powered CCTV Security Solutions for Intelligent Surveillance
          </p>
          <div className="flex gap-3 justify-center pt-4">
            <div className="text-sm text-cyan-400">✓ Real-time Detection</div>
            <div className="text-sm text-cyan-400">✓ Advanced Analytics</div>
            <div className="text-sm text-cyan-400">✓ 24/7 Monitoring</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 pointer-events-auto flex flex-col items-center gap-4">
        <div className="text-sm text-gray-400 animate-pulse">Scroll or Click Below</div>
        <Link href="/analyzer">
          <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 font-bold rounded-full transition-all transform hover:scale-110 shadow-xl hover:shadow-2xl">
            Explore Now
          </button>
        </Link>
      </div>

      <div className="absolute top-1/2 right-8 transform -translate-y-1/2 hidden lg:flex flex-col gap-4 text-xs text-gray-500">
        <div>Real-time</div>
        <div>Detection</div>
      </div>
    </div>
  )
}
