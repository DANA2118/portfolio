import { useRef } from 'react'
import type { ComponentRef, RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

interface ThirdPersonCameraProps {
  targetRef: RefObject<THREE.Group | null>
}

function ThirdPersonCamera({
  targetRef,
}: ThirdPersonCameraProps) {
  const controlsRef =
    useRef<ComponentRef<typeof OrbitControls>>(null)

  const previousPosition = useRef(
    new THREE.Vector3()
  )

  const movement = useRef(
    new THREE.Vector3()
  )

  useFrame(({ camera }) => {
    const target = targetRef.current
    const controls = controlsRef.current

    if (!target || !controls) return

    // Calculate how far the player has moved
    movement.current.subVectors(
      target.position,
      previousPosition.current
    )

    // Move the camera along with the player
    camera.position.add(movement.current)

    // Move the camera's focal point
    controls.target.add(movement.current)

    // Save the current position for the next frame
    previousPosition.current.copy(
      target.position
    )
  }, -2)

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[0, 1.2, 0]}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom
      enableRotate
      minDistance={4}
      maxDistance={12}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2 - 0.15}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
    />
  )
}

export default ThirdPersonCamera