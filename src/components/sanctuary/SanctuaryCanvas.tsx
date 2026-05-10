'use client'

import { useRef, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import * as THREE from 'three'

function GoldenPedestal() {
  return (
    <group>
      {/* Base plinth */}
      <mesh position={[0, -1.4, 0]} receiveShadow castShadow>
        <boxGeometry args={[1.8, 0.2, 1.8]} />
        <meshStandardMaterial color="#A08828" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Column */}
      <mesh position={[0, -0.5, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.28, 0.36, 1.6, 32]} />
        <meshStandardMaterial color="#C09030" metalness={0.85} roughness={0.2} />
      </mesh>
      {/* Capital */}
      <mesh position={[0, 0.36, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.55, 0.28, 0.18, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Lotus orb */}
      <mesh position={[0, 0.82, 0]} castShadow>
        <sphereGeometry args={[0.38, 64, 64]} />
        <meshStandardMaterial
          color="#F0C84A"
          metalness={0.95}
          roughness={0.05}
          emissive="#D4AF37"
          emissiveIntensity={0.08}
        />
      </mesh>
      {/* Halo ring */}
      <mesh position={[0, 0.82, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.58, 0.012, 16, 80]} />
        <meshStandardMaterial color="#D4AF37" metalness={1} roughness={0.05} emissive="#D4AF37" emissiveIntensity={0.2} />
      </mesh>
    </group>
  )
}

function Scene({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const spotRef = useRef<THREE.SpotLight>(null)

  useFrame(() => {
    if (!spotRef.current) return
    spotRef.current.position.x = THREE.MathUtils.lerp(spotRef.current.position.x, mouseX * 3.5, 0.06)
    spotRef.current.position.y = THREE.MathUtils.lerp(spotRef.current.position.y, 4 + mouseY * 1.5, 0.06)
  })

  return (
    <>
      <ambientLight intensity={0.08} />
      <spotLight
        ref={spotRef}
        position={[0, 4, 3]}
        angle={0.35}
        penumbra={0.9}
        intensity={5}
        color="#D4AF37"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-2.5, 1, 2]} intensity={0.4} color="#D4AF3766" />
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>
        <GoldenPedestal />
      </Float>
      <Environment preset="night" />
    </>
  )
}

export function SanctuaryCanvas() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width * 2 - 1
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    setMouse({ x, y })
  }

  return (
    <div onMouseMove={handleMouseMove} style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0.8, 5], fov: 42 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene mouseX={mouse.x} mouseY={mouse.y} />
        </Suspense>
      </Canvas>
    </div>
  )
}
