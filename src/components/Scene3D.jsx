import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles, ContactShadows } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/** Bottle silhouette built with a lathe – no external model files needed. */
function useBottleGeometry() {
  return useMemo(() => {
    const pts = [
      [0, -1.2], [0.48, -1.2], [0.52, -1.1], [0.52, 0.25], [0.46, 0.45],
      [0.24, 0.75], [0.2, 0.95], [0.2, 1.1], [0, 1.1],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 48)
  }, [])
}

function Bottle({ position, color, liquid, rotation = [0, 0, 0], scale = 1, speed = 1.4 }) {
  const geo = useBottleGeometry()
  const ref = useRef()
  useFrame((_, d) => { if (ref.current) ref.current.rotation.y += d * 0.35 })
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <group ref={ref} position={position} rotation={rotation} scale={scale}>
        {/* glass */}
        <mesh geometry={geo}>
          <meshPhysicalMaterial color={color} transmission={0.9} roughness={0.08} thickness={0.6} ior={1.45} clearcoat={1} transparent opacity={0.55} />
        </mesh>
        {/* juice inside */}
        <mesh position={[0, -0.45, 0]}>
          <cylinderGeometry args={[0.46, 0.46, 1.45, 40]} />
          <meshStandardMaterial color={liquid} roughness={0.25} metalness={0.05} emissive={liquid} emissiveIntensity={0.15} />
        </mesh>
        {/* label band */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.535, 0.535, 0.55, 40, 1, true]} />
          <meshStandardMaterial color="#0B5A43" roughness={0.45} side={THREE.DoubleSide} />
        </mesh>
        {/* cap */}
        <mesh position={[0, 1.18, 0]}>
          <cylinderGeometry args={[0.23, 0.23, 0.22, 32]} />
          <meshStandardMaterial color="#00968A" roughness={0.3} metalness={0.3} />
        </mesh>
      </group>
    </Float>
  )
}

function Fruit({ position, color, size = 0.45, speed = 2 }) {
  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <mesh position={position} castShadow>
        <sphereGeometry args={[size, 48, 48]} />
        <meshPhysicalMaterial color={color} roughness={0.35} clearcoat={0.8} clearcoatRoughness={0.2} />
      </mesh>
    </Float>
  )
}

function Droplet({ position, size = 0.18, speed = 3 }) {
  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={2.5}>
      <mesh position={position} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[size * 0.75, size * 2, 24]} />
        <meshPhysicalMaterial color="#4CAF7D" transmission={0.6} roughness={0.05} thickness={0.3} transparent opacity={0.8} />
      </mesh>
    </Float>
  )
}

function Rig() {
  useFrame(({ camera, pointer }) => {
    camera.position.x += (pointer.x * 0.8 - camera.position.x) * 0.04
    camera.position.y += (pointer.y * 0.5 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function Scene3D() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768
  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[5, 6, 4]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#4CAF7D" />
      <pointLight position={[4, 2, -2]} intensity={12} color="#FFB547" />

      <Bottle position={[0, 0.1, 0]} color="#ffffff" liquid="#FFB547" scale={1.25} />
      <Bottle position={[-2.1, -0.4, -1]} color="#ffffff" liquid="#FF5C7A" rotation={[0, 0, 0.25]} scale={0.9} speed={1.8} />
      <Bottle position={[2.2, -0.2, -1.2]} color="#ffffff" liquid="#9BE15D" rotation={[0, 0, -0.2]} scale={0.95} speed={1.2} />

      <Fruit position={[-1.9, 1.9, 0.3]} color="#FF9F1C" size={0.42} />
      <Fruit position={[2.7, 1.7, -0.5]} color="#FF5C7A" size={0.32} speed={2.6} />
      <Fruit position={[1.4, -1.9, 0.6]} color="#9BE15D" size={0.3} speed={2.2} />
      <Fruit position={[-1.3, -2, 0.8]} color="#FFD23F" size={0.26} speed={2.8} />

      <Droplet position={[1.1, 1.9, 0.8]} />
      <Droplet position={[-0.9, 2.1, 0.5]} size={0.14} />
      <Droplet position={[3, 0.3, 0.5]} size={0.12} />
      <Droplet position={[-3.1, 0.2, 0.4]} size={0.15} />

      <Sparkles count={isMobile ? 30 : 60} scale={[9, 5, 3]} size={2.4} speed={0.4} color="#4CAF7D" />
      <ContactShadows position={[0, -2.4, 0]} opacity={0.28} scale={10} blur={2.6} far={4} color="#000000" />
      <Rig />
    </Canvas>
  )
}
