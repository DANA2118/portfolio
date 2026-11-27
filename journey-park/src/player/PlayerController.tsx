import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'
import type { PlayerAnimation } from '../types/player'

interface PlayerControllerProps {
  playerRef: RefObject<THREE.Group | null>
  onAnimationChange: (animation: PlayerAnimation) => void
}

const WALK_SPEED = 2
const RUN_SPEED = 5
const ROTATION_SPEED = 12
const WORLD_BOUNDARY = 49

function PlayerController({
  playerRef,
  onAnimationChange,
}: PlayerControllerProps) {
  const keys = useKeyboardControls()

  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const up = useRef(new THREE.Vector3(0, 1, 0))

  const currentAnimation = useRef<PlayerAnimation>('Idle')

  useFrame(({ camera }, delta) => {
    const player = playerRef.current

    if (!player) return

    const dt = Math.min(delta, 0.05)

    // Camera-relative forward direction
    camera.getWorldDirection(forward.current)

    forward.current.y = 0
    forward.current.normalize()

    // Camera-relative right direction
    right.current
      .crossVectors(forward.current, up.current)
      .normalize()

    direction.current.set(0, 0, 0)

    // Keyboard input
    if (keys.current.KeyW) {
      direction.current.add(forward.current)
    }

    if (keys.current.KeyS) {
      direction.current.sub(forward.current)
    }

    if (keys.current.KeyA) {
      direction.current.sub(right.current)
    }

    if (keys.current.KeyD) {
      direction.current.add(right.current)
    }

    const isMoving = direction.current.lengthSq() > 0

    const isRunning =
      keys.current.ShiftLeft ||
      keys.current.ShiftRight

    const speed = isRunning ? RUN_SPEED : WALK_SPEED

    let nextAnimation: PlayerAnimation = 'Idle'

    if (isMoving) {
      direction.current.normalize()

      // Move the character
      player.position.addScaledVector(
        direction.current,
        speed * dt
      )

      // Calculate the target rotation
      const targetRotation = Math.atan2(
        direction.current.x,
        direction.current.z
      )

      const rotationDifference = Math.atan2(
        Math.sin(targetRotation - player.rotation.y),
        Math.cos(targetRotation - player.rotation.y)
      )

      // Smooth character rotation
      player.rotation.y +=
        rotationDifference *
        (1 - Math.exp(-ROTATION_SPEED * dt))

      nextAnimation = isRunning ? 'Run' : 'Walk'
    }

    // World boundaries
    player.position.x = THREE.MathUtils.clamp(
      player.position.x,
      -WORLD_BOUNDARY,
      WORLD_BOUNDARY
    )

    player.position.z = THREE.MathUtils.clamp(
      player.position.z,
      -WORLD_BOUNDARY,
      WORLD_BOUNDARY
    )

    // Update animation only when the state changes
    if (currentAnimation.current !== nextAnimation) {
      currentAnimation.current = nextAnimation

      onAnimationChange(nextAnimation)
    }
  }, -3)

  return null
}

export default PlayerController