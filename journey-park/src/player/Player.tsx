import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'

const WALK_SPEED = 5

function Player() {
  const playerRef = useRef<THREE.Group>(null)
  const keys = useKeyboardControls()

  useFrame((_, delta) => {
    if (!playerRef.current) return

    let moveX = 0
    let moveZ = 0

    if (keys.current.KeyW) moveZ -= 1
    if (keys.current.KeyS) moveZ += 1
    if (keys.current.KeyA) moveX -= 1
    if (keys.current.KeyD) moveX += 1

    const length = Math.hypot(moveX, moveZ)

    if (length > 0) {
      moveX /= length
      moveZ /= length

      const distance = WALK_SPEED * Math.min(delta, 0.05)

      playerRef.current.position.x += moveX * distance
      playerRef.current.position.z += moveZ * distance

      playerRef.current.rotation.y = Math.atan2(moveX, moveZ)
    }
  })

  return (
    <group ref={playerRef} position={[0, 0, 0]}>

      {/* Head */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.23, 24, 24]} />
        <meshStandardMaterial color="#e5ae84" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[0.55, 0.7, 0.3]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.38, 1.3, 0]} castShadow>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.38, 1.3, 0]} castShadow>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.15, 0.5, 0]} castShadow>
        <boxGeometry args={[0.23, 0.9, 0.25]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.15, 0.5, 0]} castShadow>
        <boxGeometry args={[0.23, 0.9, 0.25]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Left shoe */}
      <mesh position={[-0.15, 0.08, 0.06]} castShadow>
        <boxGeometry args={[0.25, 0.16, 0.38]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      {/* Right shoe */}
      <mesh position={[0.15, 0.08, 0.06]} castShadow>
        <boxGeometry args={[0.25, 0.16, 0.38]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

    </group>
  )
}

export default Player