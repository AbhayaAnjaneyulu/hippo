import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const createTShirtShape = () => {
  const shape = new THREE.Shape()
  // Body
  shape.moveTo(-1.5, -2.5)
  shape.lineTo(-1.5, 0.5)
  // Left sleeve
  shape.lineTo(-3, 1.5)
  shape.lineTo(-2.5, 2.5)
  shape.lineTo(-0.8, 1.2)
  // Neck left
  shape.lineTo(-0.4, 1.5)
  shape.quadraticCurveTo(0, 1.8, 0.4, 1.5)
  // Neck right
  shape.lineTo(0.8, 1.2)
  // Right sleeve
  shape.lineTo(2.5, 2.5)
  shape.lineTo(3, 1.5)
  shape.lineTo(1.5, 0.5)
  // Right body
  shape.lineTo(1.5, -2.5)
  shape.lineTo(-1.5, -2.5)
  return shape
}

export default function FloatingTShirt({
  position = [0, 0, 0],
  color = '#00d4ff',
  scale = 1,
  rotationSpeed = 0.005,
  initialRotation = [0, 0, 0],
  emissiveIntensity = 0.4,
}) {
  const meshRef = useRef()
  const hovered = useRef(false)

  const geometry = useMemo(() => {
    const shape = createTShirtShape()
    const extrudeSettings = {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.04,
      bevelSegments: 4,
    }
    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const speed = hovered.current ? rotationSpeed * 4 : rotationSpeed
    meshRef.current.rotation.y += speed
    meshRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.15
    // Gentle float
    meshRef.current.position.y =
      position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.25
  })

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={position}
      rotation={initialRotation}
      scale={scale}
      onPointerOver={() => (hovered.current = true)}
      onPointerOut={() => (hovered.current = false)}
      castShadow
    >
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={emissiveIntensity}
        metalness={0.3}
        roughness={0.4}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}
