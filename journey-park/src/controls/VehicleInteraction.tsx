import { useEffect } from 'react'
import type { RefObject } from 'react'

import { useFrame } from '@react-three/fiber'
import { useRapier } from '@react-three/rapier'

import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import { useGameStore } from '../store/gameStore'

interface VehicleInteractionProps {
    playerBodyRef: RefObject<RapierRigidBody | null>
    vehicleBodyRef: RefObject<RapierRigidBody | null>
}

const INTERACTION_DISTANCE = 3.5
const EXIT_DISTANCE = 1.8

function VehicleInteraction({
    playerBodyRef,
    vehicleBodyRef,
}: VehicleInteractionProps) {
    const { world, rapier } = useRapier()

    useFrame(() => {
        const player = playerBodyRef.current
        const vehicle = vehicleBodyRef.current

        if (!player || !vehicle) return

        const state = useGameStore.getState()

        if (state.mode === 'ON_FOOT') {
            const playerPosition = player.translation()
            const vehiclePosition = vehicle.translation()

            const distance = Math.hypot(
                playerPosition.x - vehiclePosition.x,
                playerPosition.z - vehiclePosition.z
            )

            const nearby = distance <= INTERACTION_DISTANCE

            if (state.nearVehicle !== nearby) {
                state.setNearVehicle(nearby)
                state.setInteractionMessage('')
            }
        }
    })

    useEffect(() => {
        const handleInteraction = (event: KeyboardEvent) => {
            if (event.code !== 'KeyE' || event.repeat) {
                return
            }
        

            const player = playerBodyRef.current
            const vehicle = vehicleBodyRef.current

            if (!player || !vehicle) return

            const state = useGameStore.getState()

            // Enter the vehicle
            if (state.mode === 'ON_FOOT') {
                const p = player.translation()
                const v = vehicle.translation()

                const distance = Math.hypot(
                    p.x - v.x,
                    p.z - v.z
                )
                if (distance > INTERACTION_DISTANCE) return

                // Disable the player's physical body
                player.setEnabled(false)

                state.setNearVehicle(false)
                state.setInteractionMessage('')
                state.setMode('DRIVING')

                return
            }

            // Exit the vehicle
            if (state.mode === 'DRIVING') {
                const velocity = vehicle.linvel()
                const angularVelocity = vehicle.angvel()

                const speed = Math.hypot(
                    velocity.x,
                    velocity.z
                )

                // Only exit a sufficiently stationary vehicle
                if (
                    speed > 0.5 ||
                    Math.abs(angularVelocity.y) > 0.2
                ) {
                    state.setInteractionMessage(
                        'Stop the vehicle before exiting.'
                    )

                    return
                }

                const position = vehicle.translation()
                const rotation = vehicle.rotation()

                const quaternion = new THREE.Quaternion(
                    rotation.x,
                    rotation.y,
                    rotation.z,
                    rotation.w
                )

                const exitShape = new rapier.Capsule(
                    0.6,
                    0.3
                )

                // Try the right and left sides of the car
                for (const side of [1, -1]) {
                    const offset = new THREE.Vector3(
                        EXIT_DISTANCE * side,
                        0,
                        0
                    ).applyQuaternion(quaternion)

                    const exitPosition = {
                        x: position.x + offset.x,
                        y: 0.03,
                        z: position.z + offset.z,
                    }

                    // Check whether the character fits
                    const blocked = world.intersectionWithShape(
                        {
                            x: exitPosition.x,
                            y: exitPosition.y + 0.9,
                            z: exitPosition.z,
                        },
                        { x: 0, y: 0, z: 0, w: 1 },
                        exitShape,
                        rapier.QueryFilterFlags.EXCLUDE_SENSORS,
                        undefined,
                        undefined,
                        player
                    )

                    if (blocked) continue

                    player.setTranslation(exitPosition, true)

                    player.setNextKinematicTranslation(
                        exitPosition
                    )

                    player.setEnabled(true)

                    state.setInteractionMessage('')
                    state.setMode('ON_FOOT')

                    return
                }

                state.setInteractionMessage(
                    'Exit blocked. Move the vehicle to a clear area.'
                )
            }
        }

        window.addEventListener(
            'keydown',
            handleInteraction
        )

        return () => {
            window.removeEventListener(
                'keydown',
                handleInteraction
            )
        }
    }, [playerBodyRef, vehicleBodyRef, world, rapier])

    return null
}

export default VehicleInteraction