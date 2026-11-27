import { useFrame } from '@react-three/fiber'

import {
  useEffect,
  useRef,
} from 'react'

import type { RefObject } from 'react'

import { useRapier } from '@react-three/rapier'

import type {
  RapierRigidBody,
  RapierCollider,
} from '@react-three/rapier'

import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'

import type { PlayerAnimation } from '../types/player'
import { useGameStore } from '../store/gameStore'

interface PlayerControllerProps {
  playerRef: RefObject<THREE.Group | null>
  bodyRef: RefObject<RapierRigidBody | null>
  colliderRef: RefObject<RapierCollider | null>
  onAnimationChange: (animation: PlayerAnimation) => void
}

const WALK_SPEED = 2
const RUN_SPEED = 5
const ROTATION_SPEED = 12

function PlayerController({
  playerRef,
  bodyRef,
  colliderRef,
  onAnimationChange,
}: PlayerControllerProps) {
  const keys = useKeyboardControls()

  const { world } = useRapier()

  const controllerRef = useRef<
    ReturnType<typeof world.createCharacterController> | null
  >(null)

  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const direction = useRef(new THREE.Vector3())
  const up = useRef(new THREE.Vector3(0, 1, 0))

  const currentAnimation =
    useRef<PlayerAnimation>('Idle')

  useEffect(() => {
    const controller =
      world.createCharacterController(0.02)

    controller.setSlideEnabled(true)

    controllerRef.current = controller

    return () => {
      controllerRef.current = null
      world.removeCharacterController(controller)
    }
  }, [world])

  useFrame(({ camera }, delta) => {
    const player = playerRef.current
    const body = bodyRef.current
    const collider = colliderRef.current
    const controller = controllerRef.current

    if (!player || !body || !collider || !controller) {
      return
    }

    if (useGameStore.getState().mode !== 'ON_FOOT') {
      if (currentAnimation.current !== 'Idle') {
        currentAnimation.current = 'Idle'
        onAnimationChange('Idle')
      }

      return
    }

    const dt = Math.min(delta, 0.05)

    // Camera-relative movement
    camera.getWorldDirection(forward.current)

    forward.current.y = 0
    forward.current.normalize()

    right.current
      .crossVectors(forward.current, up.current)
      .normalize()

    direction.current.set(0, 0, 0)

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

    const isMoving =
      direction.current.lengthSq() > 0

    const isRunning =
      keys.current.ShiftLeft ||
      keys.current.ShiftRight

    const speed =
      isRunning ? RUN_SPEED : WALK_SPEED

    let nextAnimation: PlayerAnimation = 'Idle'

    if (isMoving) {
      direction.current.normalize()

      // Calculate collision-safe movement
      controller.computeColliderMovement(
        collider,
        {
          x: direction.current.x * speed * dt,
          y: 0,
          z: direction.current.z * speed * dt,
        }
      )

      const movement =
        controller.computedMovement()

      const position = body.translation()

      body.setNextKinematicTranslation({
        x: position.x + movement.x,
        y: position.y,
        z: position.z + movement.z,
      })

      // Rotate the visible character
      const targetRotation = Math.atan2(
        direction.current.x,
        direction.current.z
      )

      const difference = Math.atan2(
        Math.sin(targetRotation - player.rotation.y),
        Math.cos(targetRotation - player.rotation.y)
      )

      player.rotation.y +=
        difference *
        (1 - Math.exp(-ROTATION_SPEED * dt))

      // Animate only when movement is possible
      const actualDistance = Math.hypot(
        movement.x,
        movement.z
      )

      if (actualDistance > 0.0001) {
        nextAnimation = isRunning ? 'Run' : 'Walk'
      }
    }

    if (currentAnimation.current !== nextAnimation) {
      currentAnimation.current = nextAnimation

      onAnimationChange(nextAnimation)
    }
  }, -3)

  return null
}

export default PlayerController