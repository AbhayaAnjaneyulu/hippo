import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, Float } from '@react-three/drei'
import * as THREE from 'three'

const createTShirtShape = () => {
  const shape = new THREE.Shape()
  shape.moveTo(-1.5, -2.5)
  shape.lineTo(-1.5, 0.5)
  shape.lineTo(-3, 1.5)
  shape.lineTo(-2.5, 2.5)
  shape.lineTo(-0.8, 1.2)
  shape.lineTo(-0.4, 1.5)
  shape.quadraticCurveTo(0, 1.8, 0.4, 1.5)
  shape.lineTo(0.8, 1.2)
  shape.lineTo(2.5, 2.5)
  shape.lineTo(3, 1.5)
  shape.lineTo(1.5, 0.5)
  shape.lineTo(1.5, -2.5)
  shape.lineTo(-1.5, -2.5)
  return shape
}

function ProductTShirt({ color = '#00d4ff', isAnimating = true }) {
  const meshRef = useRef()
  const matRef = useRef()

  const geometry = useMemo(() => {
    const shape = createTShirtShape()
    const extrudeSettings = {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.05,
      bevelSegments: 6,
    }
    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  useFrame((state) => {
    if (!meshRef.current || !isAnimating) return
    meshRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.4) * 0.3
    if (matRef.current) {
      matRef.current.emissiveIntensity =
        0.3 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1
    }
  })

  return (
    <Float speed={1.0} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh
        ref={meshRef}
        geometry={geometry}
        position={[0, 0, 0]}
        scale={0.7}
        castShadow
      >
        <meshStandardMaterial
          ref={matRef}
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.2}
          roughness={0.35}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  )
}

export default function ProductViewer({ color = '#00d4ff' }) {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        shadows
      >
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          color="#ffffff"
          castShadow
        />
        <pointLight position={[-4, 2, 3]} intensity={2.5} color="#00d4ff" distance={12} />
        <pointLight position={[4, -2, 3]} intensity={2} color="#a855f7" distance={12} />
        <spotLight
          position={[0, 8, 4]}
          angle={0.3}
          penumbra={1}
          intensity={3}
          color={color}
          castShadow
        />

        <ProductTShirt color={color} />

        <ContactShadows
          position={[0, -2.5, 0]}
          opacity={0.4}
          scale={8}
          blur={2}
          far={4}
          color={color}
        />

        <Environment preset="night" />

        <OrbitControls
          enablePan={false}
          minDistance={4}
          maxDistance={14}
          autoRotate={false}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>
    </div>
  )
}
