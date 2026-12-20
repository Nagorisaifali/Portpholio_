import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Image, OrbitControls, RoundedBox, Sparkles, Stars } from '@react-three/drei'

const PHOTO = '/images/saif-photo.jpg'
const CARD_W = 2.4
const CARD_H = 3.0 // photo is 4:5

// Photo on a rounded 3D slab with an accent-colored edge.
// It floats, sways gently and leans toward the mouse.
function PhotoCard({ accent }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const g = ref.current
    g.position.y = Math.sin(t * 0.8) * 0.08
    const targetY = Math.sin(t * 0.35) * 0.18 + state.pointer.x * 0.35
    const targetX = -state.pointer.y * 0.2 + Math.sin(t * 0.5) * 0.04
    g.rotation.y += (targetY - g.rotation.y) * 0.06
    g.rotation.x += (targetX - g.rotation.x) * 0.06
  })

  return (
    <group ref={ref}>
      {/* slab: the visible edge around the photo */}
      <RoundedBox args={[CARD_W + 0.16, CARD_H + 0.16, 0.16]} radius={0.1} smoothness={5}>
        <meshStandardMaterial color={accent.core} metalness={0.65} roughness={0.28} />
      </RoundedBox>
      {/* thin dark inner frame */}
      <RoundedBox args={[CARD_W + 0.04, CARD_H + 0.04, 0.17]} radius={0.08} smoothness={5}>
        <meshStandardMaterial color="#0d1117" metalness={0.3} roughness={0.6} />
      </RoundedBox>
      {/* the photo */}
      <Image url={PHOTO} scale={[CARD_W, CARD_H]} radius={0.08} position={[0, 0, 0.09]} toneMapped={false} />
      {/* soft glass highlight across the top corner */}
      <mesh position={[-0.35, 0.75, 0.095]} rotation={[0, 0, -0.6]}>
        <planeGeometry args={[0.5, 3.4]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.06} depthWrite={false} />
      </mesh>
    </group>
  )
}

// Glow and halo ring behind the card
function Halo({ accent }) {
  const ring = useRef()
  useFrame((state) => {
    ring.current.rotation.z = state.clock.getElapsedTime() * 0.15
  })
  return (
    <group position={[0, 0, -0.6]}>
      <mesh>
        <circleGeometry args={[2.2, 64]} />
        <meshBasicMaterial color={accent.core} transparent opacity={0.1} depthWrite={false} />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[2.05, 0.012, 16, 200]} />
        <meshStandardMaterial color={accent.ring} emissive={accent.ring} emissiveIntensity={0.8} />
      </mesh>
    </group>
  )
}

// Tilted rings orbiting the card: part in front, part behind
function OrbitRings({ accent }) {
  const a = useRef()
  const b = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    a.current.rotation.z = t * 0.25
    b.current.rotation.z = -t * 0.18
  })
  return (
    <group>
      <mesh ref={a} rotation={[Math.PI / 2.3, 0.25, 0]}>
        <torusGeometry args={[2.35, 0.018, 16, 200]} />
        <meshStandardMaterial color={accent.ring} emissive={accent.ring} emissiveIntensity={0.9} />
      </mesh>
      <mesh ref={b} rotation={[Math.PI / 1.75, -0.35, 0]}>
        <torusGeometry args={[2.7, 0.012, 16, 200]} />
        <meshStandardMaterial color="#c9d1d9" emissive="#8b949e" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

// Small shapes orbiting the card
const satellites = [
  { radius: 2.35, speed: 0.55, offset: 0, color: 'accent', shape: 'box', tilt: 0.38 },
  { radius: 2.7, speed: -0.4, offset: 2, color: '#c9d1d9', shape: 'octa', tilt: -0.3 },
  { radius: 2.35, speed: 0.55, offset: Math.PI, color: '#c9d1d9', shape: 'sphere', tilt: 0.38 },
  { radius: 2.7, speed: -0.4, offset: 5, color: 'accent', shape: 'cone', tilt: -0.3 },
]

function Satellite({ radius, speed, offset, color, shape, tilt }) {
  const ref = useRef()
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed + offset
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * tilt, Math.sin(t) * radius * 0.55)
    ref.current.rotation.x += 0.02
    ref.current.rotation.y += 0.015
  })
  return (
    <mesh ref={ref} scale={0.18}>
      {shape === 'box' && <boxGeometry args={[1, 1, 1]} />}
      {shape === 'octa' && <octahedronGeometry args={[1]} />}
      {shape === 'sphere' && <sphereGeometry args={[0.8, 32, 32]} />}
      {shape === 'cone' && <coneGeometry args={[0.8, 1.4, 6]} />}
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} metalness={0.6} roughness={0.25} />
    </mesh>
  )
}

export default function Scene3D({ dark = true, accent }) {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={dark ? 0.6 : 1} />
      <directionalLight position={[4, 5, 6]} intensity={1.8} />
      <pointLight position={[-4, -2, 3]} intensity={25} color={accent.ring} />
      <pointLight position={[4, 2, 2]} intensity={15} color="#ffffff" />

      <Halo accent={accent} />
      <Suspense fallback={null}>
        <PhotoCard accent={accent} />
      </Suspense>
      <OrbitRings accent={accent} />
      {satellites.map((s, i) => (
        <Satellite key={i} {...s} color={s.color === 'accent' ? accent.ring : s.color} />
      ))}

      <Sparkles count={36} scale={[7, 6, 4]} size={2} speed={0.3} color={dark ? accent.ring : accent.core} />
      {dark && <Stars radius={60} depth={40} count={800} factor={2.5} fade speed={1} />}

      {/* drag to tilt, limited so the back of the card never shows */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minAzimuthAngle={-0.55}
        maxAzimuthAngle={0.55}
        minPolarAngle={Math.PI / 2 - 0.35}
        maxPolarAngle={Math.PI / 2 + 0.35}
        rotateSpeed={0.5}
      />
    </Canvas>
  )
}
