import { useRef } from 'react'

import type {
  ComponentRef,
  RefObject,
} from 'react'

import { useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

import * as THREE from 'three'

import { useGameStore } from '../store/gameStore'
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

  const previousMode = useRef<GameMode>('ON_FOOT')

  const previousYaw = useRef(0)

  const targetPosition = useRef(new THREE.Vector3())

  const movement = useRef(new THREE.Vector3())

  const offset = useRef(new THREE.Vector3())

  const quaternion = useRef(new THREE.Quaternion())

  const euler = useRef(new THREE.Euler())

  const up = useRef(new THREE.Vector3(0, 1, 0))

  useFrame(({ camera }, delta) => {
    const controls = controlsRef.current

    const mode = useGameStore.getState().mode

    // Speed-sensitive camera field of view
    if (camera instanceof THREE.PerspectiveCamera) {
      const speed = useGameStore.getState().vehicleSpeed

      const speedRatio = THREE.MathUtils.clamp(
        speed / 36,
        0,
        1
      )

      const targetFov =
        mode === 'DRIVING'
          ? 50 + speedRatio * 8
          : 50

      const nextFov = THREE.MathUtils.damp(
        camera.fov,
        targetFov,
        3,
        Math.min(delta, 0.05)
      )

      if (Math.abs(camera.fov - nextFov) > 0.001) {
        camera.fov = nextFov
        camera.updateProjectionMatrix()
      }
    }

    const target =
      mode === 'DRIVING'
        ? vehicleRef.current
        : playerRef.current

    if (!target || !controls) return

    target.getWorldPosition(targetPosition.current)

    targetPosition.current.y +=
      mode === 'DRIVING' ? 0.9 : 1.2

    target.getWorldQuaternion(quaternion.current)

    euler.current.setFromQuaternion(
      quaternion.current,
      'YXZ'
    )

    const yaw = euler.current.y

    // Switch between player and vehicle cameras
    if (previousMode.current !== mode) {
      offset.current.set(
        0,
        mode === 'DRIVING' ? 4 : 3.8,
        mode === 'DRIVING' ? -9 : -8
      )

      offset.current.applyAxisAngle(up.current, yaw)

      camera.position
        .copy(targetPosition.current)
        .add(offset.current)

      controls.target.copy(targetPosition.current)

      controls.update()

      previousMode.current = mode

      previousYaw.current = yaw

      return
    }

    // Follow the active target's position
    movement.current.subVectors(
      targetPosition.current,
      controls.target
    )

    camera.position.add(movement.current)

    controls.target.copy(targetPosition.current)

    // Rotate the driving camera with the vehicle
    if (mode === 'DRIVING') {
      const yawDifference = Math.atan2(
        Math.sin(yaw - previousYaw.current),
        Math.cos(yaw - previousYaw.current)
      )

      offset.current
        .subVectors(
          camera.position,
          targetPosition.current
        )
        .applyAxisAngle(
          up.current,
          yawDifference
        )

      camera.position
        .copy(targetPosition.current)
        .add(offset.current)
    }

    previousYaw.current = yaw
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