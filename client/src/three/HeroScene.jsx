import React, { useRef, useMemo, useCallback } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import * as THREE from 'three'
import FloatingTShirt from './FloatingTShirt'

// ─── Particle Field ────────────────────────────────────────────────────────────
function ParticleField({ count = 200 }) {
  const meshRef = useRef()

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#00d4ff'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#00ffaa'),
    ]
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [count])

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.02
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

// ─── Camera Parallax ───────────────────────────────────────────────────────────
function CameraRig({ mouse }) {
  useFrame((state) => {
    state.camera.position.x +=
      (mouse.current[0] * 2 - state.camera.position.x) * 0.04
    state.camera.position.y +=
      (-mouse.current[1] * 1.5 - state.camera.position.y) * 0.04
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

// ─── Glowing Ring ──────────────────────────────────────────────────────────────
function GlowRing({ position, color, radius = 3, tube = 0.03 }) {
  const ref = useRef()
  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * 0.3
    ref.current.rotation.z = state.clock.elapsedTime * 0.2
  })
  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, tube, 16, 100]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.6}
      />
    </mesh>
  )
}

// ─── Scene Contents ────────────────────────────────────────────────────────────
function SceneContents({ mouse }) {
  return (
    <>
      <CameraRig mouse={mouse} />

      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, 3, 2]} intensity={2} color="#00d4ff" distance={15} />
      <pointLight position={[5, -3, 2]} intensity={2} color="#a855f7" distance={15} />
      <pointLight position={[0, 0, 6]} intensity={1.5} color="#00ffaa" distance={10} />
      <spotLight
        position={[0, 10, 5]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        color="#00d4ff"
        castShadow
      />

      {/* Stars */}
      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />

      {/* Particle Field */}
      <ParticleField count={250} />

      {/* Glowing rings */}
      <GlowRing position={[-8, 2, -5]} color="#00d4ff" radius={2.5} />
      <GlowRing position={[8, -2, -8]} color="#a855f7" radius={3} />
      <GlowRing position={[0, -5, -10]} color="#00ffaa" radius={4} />

      {/* Floating T-Shirts */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
        <FloatingTShirt
          position={[-5, 1, -2]}
          color="#00d4ff"
          scale={0.55}
          rotationSpeed={0.006}
          emissiveIntensity={0.5}
        />
      </Float>

      <Float speed={0.9} rotationIntensity={0.4} floatIntensity={0.6}>
        <FloatingTShirt
          position={[5, -1, -3]}
          color="#a855f7"
          scale={0.48}
          rotationSpeed={0.004}
          initialRotation={[0, Math.PI / 4, 0]}
          emissiveIntensity={0.5}
        />
      </Float>

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1.0}>
        <FloatingTShirt
          position={[0, 3, -6]}
          color="#00ffaa"
          scale={0.35}
          rotationSpeed={0.008}
          initialRotation={[0.2, 0, 0.1]}
          emissiveIntensity={0.4}
        />
      </Float>

      <Float speed={0.7} rotationIntensity={0.5} floatIntensity={0.7}>
        <FloatingTShirt
          position={[-7, -3, -5]}
          color="#ff6b6b"
          scale={0.42}
          rotationSpeed={0.005}
          initialRotation={[0, -Math.PI / 6, 0]}
          emissiveIntensity={0.4}
        />
      </Float>

      <Float speed={1.1} rotationIntensity={0.3} floatIntensity={0.9}>
        <FloatingTShirt
          position={[7, 3, -7]}
          color="#ffd700"
          scale={0.38}
          rotationSpeed={0.007}
          initialRotation={[0.1, Math.PI / 3, 0]}
          emissiveIntensity={0.35}
        />
      </Float>

      <Float speed={0.8} rotationIntensity={0.6} floatIntensity={0.5}>
        <FloatingTShirt
          position={[2, -4, -4]}
          color="#ffffff"
          scale={0.3}
          rotationSpeed={0.009}
          emissiveIntensity={0.2}
        />
      </Float>
    </>
  )
}

// ─── Main HeroScene Export ─────────────────────────────────────────────────────
export default function HeroScene() {
  const mouse = useRef([0, 0])

  const handleMouseMove = useCallback((e) => {
    mouse.current = [
      (e.clientX / window.innerWidth) * 2 - 1,
      -(e.clientY / window.innerHeight) * 2 + 1,
    ]
  }, [])

  return (
    <div
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
      onMouseMove={handleMouseMove}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <SceneContents mouse={mouse} />
      </Canvas>
    </div>
  )
}
