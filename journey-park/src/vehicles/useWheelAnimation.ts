import { useRef } from 'react'
import type { RefObject } from 'react'

import { useFrame } from '@react-three/fiber'
import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import useKeyboardControls from '../controls/useKeyboardControls'
import { useGameStore } from '../store/gameStore'

export interface AnimatedWheel {
    steeringPivot: THREE.Group
    rotationPivot: THREE.Group
    radius: number
    isFront: boolean
}

const MAX_STEERING_ANGLE = Math.PI / 6
const STEERING_SMOOTHNESS = 10

export function useWheelAnimation(
    wheels: AnimatedWheel[],
    bodyRef: RefObject<RapierRigidBody | null>
) {
    const keys = useKeyboardControls()

    const steeringAngle = useRef(0)

    const quaternion = useRef(new THREE.Quaternion())
    const forward = useRef(new THREE.Vector3())
    const velocity = useRef(new THREE.Vector3())

    useFrame((_, delta) => {
        const body = bodyRef.current

        if (!body) return

        const dt = Math.min(delta, 0.05)

        const isDriving =
            useGameStore.getState().mode === 'DRIVING'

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

        const linearVelocity = body.linvel()

        velocity.current.set(
            linearVelocity.x,
            0,
            linearVelocity.z
        )

        // Signed forward or reverse speed
        const speed = velocity.current.dot(
            forward.current
        )

        let steering = 0

        if (isDriving) {
            if (keys.current.KeyA) steering += 1
            if (keys.current.KeyD) steering -= 1
        }

        const targetAngle =
            steering * MAX_STEERING_ANGLE

        steeringAngle.current = THREE.MathUtils.damp(
            steeringAngle.current,
            targetAngle,
            STEERING_SMOOTHNESS,
            dt
        )

        for (const wheel of wheels) {
            // Rotate according to actual vehicle speed
            wheel.rotationPivot.rotateX(
                (speed / wheel.radius) * dt
            )

            // Only front wheels can steer
            if (wheel.isFront) {
                wheel.steeringPivot.rotation.set(
                    0,
                    steeringAngle.current,
                    0
                )
            }
        }
    }, -2.3)
}