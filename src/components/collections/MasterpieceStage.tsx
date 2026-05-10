'use client'

import { useRef, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Environment } from '@react-three/drei'
import * as THREE from 'three'
import type { MaterialCategory } from '@/lib/data'

/* Material physics per category */
const MAT_PROPS: Record<MaterialCategory, { color: string; metalness: number; roughness: number; emissive: string; emissiveIntensity: number }> = {
  Bronze: { color: '#B8860B', metalness: 0.9,  roughness: 0.08, emissive: '#6B4A00', emissiveIntensity: 0.04 },
  Gilt:   { color: '#F0C84A', metalness: 0.95, roughness: 0.04, emissive: '#D4AF37', emissiveIntensity: 0.10 },
  Stone:  { color: '#6B5B45', metalness: 0.04, roughness: 0.80, emissive: '#000000', emissiveIntensity: 0.0  },
  Wood:   { color: '#5C3A1A', metalness: 0.0,  roughness: 0.90, emissive: '#000000', emissiveIntensity: 0.0  },
  Textile:{ color: '#C09030', metalness: 0.3,  roughness: 0.55, emissive: '#8B6020', emissiveIntensity: 0.06 },
}

function ArtworkForm({ category, accent }: { category: MaterialCategory; accent: string }) {
  const mat = MAT_PROPS[category]

  /* Stone/Wood: angular base form */
  if (category === 'Stone' || category === 'Wood') {
    return (
      <group>
        {/* Pedestal */}
        <mesh position={[0, -1.3, 0]}>
          <boxGeometry args={[1.6, 0.18, 1.6]} />
          <meshStandardMaterial color="#1A1A1A" metalness={0.1} roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.55, 0]}>
          <cylinderGeometry args={[0.25, 0.32, 1.4, 8]} />
          <meshStandardMaterial color="#141414" metalness={0.05} roughness={0.95} />
        </mesh>
        {/* Artwork: octahedron suggests deity form */}
        <mesh position={[0, 0.55, 0]}>
          <octahedronGeometry args={[0.55, 2]} />
          <meshStandardMaterial {...mat} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <torusGeometry args={[0.72, 0.01, 8, 48]} />
          <meshStandardMaterial color={accent} metalness={0.5} roughness={0.4} transparent opacity={0.3} />
        </mesh>
      </group>
    )
  }

  /* Textile: flat diamond suggests thangka */
  if (category === 'Textile') {
    return (
      <group>
        <mesh position={[0, -1.3, 0]}>
          <boxGeometry args={[1.4, 0.12, 0.8]} />
          <meshStandardMaterial color="#111111" metalness={0.1} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[1.2, 1.6]} />
          <meshStandardMaterial {...mat} side={THREE.DoubleSide} />
        </mesh>
        {/* Frame */}
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[1.35, 1.75]} />
          <meshStandardMaterial color={accent} metalness={0.6} roughness={0.3} side={THREE.DoubleSide} transparent opacity={0.15} />
        </mesh>
      </group>
    )
  }

  /* Bronze / Gilt: elegant pedestal with glowing orb */
  return (
    <group>
      <mesh position={[0, -1.4, 0]}>
        <cylinderGeometry args={[0.9, 1.1, 0.16, 40]} />
        <meshStandardMaterial color="#A08828" metalness={0.88} roughness={0.12} />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.26, 0.36, 1.58, 32]} />
        <meshStandardMaterial color="#B09020" metalness={0.84} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.38, 0]}>
        <cylinderGeometry args={[0.58, 0.26, 0.16, 32]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.92} roughness={0.08} />
      </mesh>
      {/* Deity form — icosahedron for multi-faceted divinity */}
      <mesh position={[0, 0.94, 0]}>
        <icosahedronGeometry args={[0.44, 1]} />
        <meshStandardMaterial {...mat} />
      </mesh>
      {/* Halo */}
      <mesh position={[0, 0.94, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.62, 0.013, 16, 80]} />
        <meshStandardMaterial color={accent} metalness={1} roughness={0.04} emissive={accent} emissiveIntensity={0.25} />
      </mesh>
    </group>
  )
}

function Scene({
  mouseX,
  mouseY,
  category,
  accent,
}: {
  mouseX: number
  mouseY: number
  category: MaterialCategory
  accent: string
}) {
  const keyRef = useRef<THREE.SpotLight>(null)
  const fillRef = useRef<THREE.PointLight>(null)

  useFrame(() => {
    if (keyRef.current) {
      keyRef.current.position.x = THREE.MathUtils.lerp(keyRef.current.position.x, mouseX * 4, 0.07)
      keyRef.current.position.y = THREE.MathUtils.lerp(keyRef.current.position.y, 4.5 + mouseY * 2, 0.07)
    }
    if (fillRef.current) {
      fillRef.current.position.x = THREE.MathUtils.lerp(fillRef.current.position.x, -mouseX * 2, 0.04)
    }
  })

  const isMetal = category === 'Bronze' || category === 'Gilt'
  const keyIntensity = isMetal ? 10 : 6
  const accentColor = accent

  return (
    <>
      <ambientLight intensity={0.06} />
      <spotLight
        ref={keyRef}
        position={[0, 4.5, 3.5]}
        angle={0.22}
        penumbra={0.55}
        intensity={keyIntensity}
        color="#F5EDD5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight ref={fillRef} position={[-3, 2, 2]} intensity={1.2} color={accentColor} />
      <pointLight position={[2, -1, 2]} intensity={0.3} color="#1A1A2E" />
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.38}>
        <ArtworkForm category={category} accent={accent} />
      </Float>
      <Environment preset="night" />
    </>
  )
}

export function MasterpieceStage({
  category,
  accent,
}: {
  category: MaterialCategory
  accent: string
}) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width * 2 - 1
    const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    setMouse({ x, y })
  }

  return (
    <div onMouseMove={onMove} style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0.6, 5.5], fov: 38 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
        shadows
      >
        <Suspense fallback={null}>
          <Scene mouseX={mouse.x} mouseY={mouse.y} category={category} accent={accent} />
        </Suspense>
      </Canvas>
    </div>
  )
}
