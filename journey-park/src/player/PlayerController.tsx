import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { RefObject } from 'react'
import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'

interface PlayerControllerProps {
  playerRef: RefObject<THREE.Group | null>
}

const WALK_SPEED = 5
const ROTATION_SPEED = 12
const WORLD_BOUNDARY = 49

function PlayerController({
  playerRef,
}: PlayerControllerProps) {
  const keys = useKeyboardControls()

  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const up = useRef(new THREE.Vector3(0, 1, 0))

  useFrame(({ camera }, delta) => {
    const player = playerRef.current

    if (!player) return

    const dt = Math.min(delta, 0.05)

    // Get the camera's forward direction
    camera.getWorldDirection(forward.current)

    // Restrict movement to the ground
    forward.current.y = 0
    forward.current.normalize()

    // Calculate the camera's right direction
    right.current
      .crossVectors(forward.current, up.current)
      .normalize()

    // Reset movement direction
    direction.current.set(0, 0, 0)

    // Camera-relative keyboard movement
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

    // Move only when a movement key is pressed
    if (direction.current.lengthSq() > 0) {
      direction.current.normalize()

      player.position.addScaledVector(
        direction.current,
        WALK_SPEED * dt
      )

      // Calculate the desired facing direction
      const targetRotation = Math.atan2(
        direction.current.x,
        direction.current.z
      )

      // Calculate the shortest rotation angle
      const rotationDifference = Math.atan2(
        Math.sin(targetRotation - player.rotation.y),
        Math.cos(targetRotation - player.rotation.y)
      )

      // Smoothly rotate the character
      player.rotation.y +=
        rotationDifference *
        (1 - Math.exp(-ROTATION_SPEED * dt))
    }

    // Prevent walking outside the ground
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
  }, -3)

  return null
}

export default PlayerController