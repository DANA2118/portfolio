import { useRef } from 'react'
import type { RefObject } from 'react'

import { useFrame } from '@react-three/fiber'
import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'

import { useGameStore } from '../store/gameStore'
import type { VehicleGear } from '../store/gameStore'

interface VehicleControllerProps {
  bodyRef: RefObject<RapierRigidBody | null>
}

const MAX_FORWARD_SPEED = 10
const MAX_REVERSE_SPEED = 3

const ACCELERATION = 4
const BRAKE_FORCE = 10
const DECELERATION = 2

const STEERING_SPEED = 1.5
const LATERAL_GRIP = 8

function moveTowards(
  current: number,
  target: number,
  maxDelta: number
) {
  if (Math.abs(target - current) <= maxDelta) {
    return target
  }

  return current +
    Math.sign(target - current) * maxDelta
}

function VehicleController({
  bodyRef,
}: VehicleControllerProps) {
  const keys = useKeyboardControls()

  const quaternion = useRef(new THREE.Quaternion())

  const forward = useRef(new THREE.Vector3())
  const right = useRef(new THREE.Vector3())
  const velocity = useRef(new THREE.Vector3())

  useFrame((_, delta) => {
    const body = bodyRef.current

    if (!body) return

    const state = useGameStore.getState()

    const dt = Math.min(delta, 0.05)

    // Keep the vehicle stationary when unoccupied
    if (state.mode !== 'DRIVING') {
      body.setLinvel({ x: 0, y: 0, z: 0 }, false)
      body.setAngvel({ x: 0, y: 0, z: 0 }, false)

      return
    }

    // Get the vehicle's current orientation
    const rotation = body.rotation()

    quaternion.current.set(
      rotation.x,
      rotation.y,
      rotation.z,
      rotation.w
    )

    // Positive Z represents forward
    forward.current
      .set(0, 0, 1)
      .applyQuaternion(quaternion.current)
      .normalize()

    right.current
      .set(-1, 0, 0)
      .applyQuaternion(quaternion.current)
      .normalize()

    // Read the actual physics velocity
    const currentVelocity = body.linvel()

    velocity.current.set(
      currentVelocity.x,
      0,
      currentVelocity.z
    )

    let speed = velocity.current.dot(forward.current)

    let lateralSpeed = velocity.current.dot(right.current)

    // Acceleration and braking
    if (keys.current.Space) {
      speed = moveTowards(
        speed,
        0,
        BRAKE_FORCE * dt
      )
    } else if (keys.current.KeyW && !keys.current.KeyS) {
      speed = moveTowards(
        speed,
        MAX_FORWARD_SPEED,
        (speed < 0 ? BRAKE_FORCE : ACCELERATION) * dt
      )
    } else if (keys.current.KeyS && !keys.current.KeyW) {
      speed = moveTowards(
        speed,
        speed > 0 ? 0 : -MAX_REVERSE_SPEED,
        (speed > 0 ? BRAKE_FORCE : ACCELERATION) * dt
      )
    } else if (keys.current.KeyW && keys.current.KeyS) {
      speed = moveTowards(
        speed,
        0,
        BRAKE_FORCE * dt
      )
    } else {
      speed = moveTowards(
        speed,
        0,
        DECELERATION * dt
      )
    }

    speed = THREE.MathUtils.clamp(
      speed,
      -MAX_REVERSE_SPEED,
      MAX_FORWARD_SPEED
    )

    // Reduce sideways sliding
    lateralSpeed *= Math.exp(-LATERAL_GRIP * dt)

    // Steering input
    let steering = 0

    if (keys.current.KeyA) steering += 1
    if (keys.current.KeyD) steering -= 1

    const steeringFactor = Math.min(
      Math.abs(speed) / 3,
      1
    )

    // Reverse steering when moving backwards
    const angularSpeed =
      steering *
      STEERING_SPEED *
      steeringFactor *
      Math.sign(speed)

    body.setAngvel(
      {
        x: 0,
        y: angularSpeed,
        z: 0,
      },
      true
    )

    // Apply movement through the physics engine
    velocity.current
      .copy(forward.current)
      .multiplyScalar(speed)
      .addScaledVector(
        right.current,
        lateralSpeed
      )

    body.setLinvel(
      {
        x: velocity.current.x,
        y: 0,
        z: velocity.current.z,
      },
      true
    )
  }, -3)

  // Read actual speed after the physics simulation
  useFrame(() => {
    const body = bodyRef.current

    if (!body) return

    const state = useGameStore.getState()

    let displaySpeed = 0
    let gear: VehicleGear = 'N'

    if (state.mode === 'DRIVING') {
      const velocity = body.linvel()

      displaySpeed = Math.round(
        Math.hypot(velocity.x, velocity.z) * 3.6
      )

      const rotation = body.rotation()

      quaternion.current.set(
        rotation.x,
        rotation.y,
        rotation.z,
        rotation.w
      )

      forward.current
        .set(0, 0, 1)
        .applyQuaternion(quaternion.current)

      const longitudinalSpeed =
        velocity.x * forward.current.x +
        velocity.z * forward.current.z

      if (longitudinalSpeed > 0.1) {
        gear = 'D'
      } else if (longitudinalSpeed < -0.1) {
        gear = 'R'
      }
    }

    if (
      state.vehicleSpeed !== displaySpeed ||
      state.vehicleGear !== gear
    ) {
      state.setVehicleTelemetry(displaySpeed, gear)
    }
  }, -2.4)

  return null
}

export default VehicleController