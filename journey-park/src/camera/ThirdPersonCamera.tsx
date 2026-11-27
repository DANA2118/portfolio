import { useRef } from 'react'

import type {
  ComponentRef,
  RefObject,
} from 'react'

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

  const previousPosition =
    useRef(new THREE.Vector3())

  const currentPosition =
    useRef(new THREE.Vector3())

  const movement =
    useRef(new THREE.Vector3())

  useFrame(({ camera }) => {
    const target = targetRef.current
    const controls = controlsRef.current

    if (!target || !controls) return

    // Get the actual world position
    target.getWorldPosition(currentPosition.current)

    movement.current.subVectors(
      currentPosition.current,
      previousPosition.current
    )

    camera.position.add(movement.current)

    controls.target.add(movement.current)

    previousPosition.current.copy(
      currentPosition.current
    )
  }, -2)

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[0, 1, 2]}
      enableDamping
      dampingFactor={0.08}
      enablePan={false}
      enableZoom
      enableRotate
      minDistance={4}
      maxDistance={6}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2 - 0.15}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
    />
  )
}

export default ThirdPersonCamera