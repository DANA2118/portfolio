import { useRef } from 'react'

import type {
  ComponentRef,
  RefObject,
} from 'react'

import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import * as THREE from 'three'

import {
  useGameStore,
} from '../store/gameStore'

import type { GameMode } from '../store/gameStore'

interface ThirdPersonCameraProps {
  playerRef: RefObject<THREE.Group | null>
  vehicleRef: RefObject<THREE.Group | null>
}

function ThirdPersonCamera({
  playerRef,
  vehicleRef,
}: ThirdPersonCameraProps) {
  const controlsRef =
    useRef<ComponentRef<typeof OrbitControls>>(null)

  const previousMode =
    useRef<GameMode>('ON_FOOT')

  const targetPosition =
    useRef(new THREE.Vector3())

  const movement =
    useRef(new THREE.Vector3())

  useFrame(({ camera }) => {
    const controls = controlsRef.current
    const mode = useGameStore.getState().mode

    const target =
      mode === 'DRIVING'
        ? vehicleRef.current
        : playerRef.current

    if (!target || !controls) return

    target.getWorldPosition(
      targetPosition.current
    )

    targetPosition.current.y +=
      mode === 'DRIVING' ? 0.9 : 1.2

    if (previousMode.current !== mode) {
      // Reset the camera when switching targets
      const rotation =
        target.getWorldQuaternion(
          new THREE.Quaternion()
        )

      const offset = new THREE.Vector3(
        0,
        mode === 'DRIVING' ? 5 : 3.8,
        mode === 'DRIVING' ? -9 : -8
      ).applyQuaternion(rotation)

      camera.position
        .copy(targetPosition.current)
        .add(offset)

      controls.target.copy(
        targetPosition.current
      )

      controls.update()

      previousMode.current = mode

      return
    }

    // Follow the active target
    movement.current.subVectors(
      targetPosition.current,
      controls.target
    )

    camera.position.add(movement.current)

    controls.target.copy(
      targetPosition.current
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
      maxDistance={15}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2 - 0.15}
      rotateSpeed={0.6}
      zoomSpeed={0.8}
    />
  )
}

export default ThirdPersonCamera