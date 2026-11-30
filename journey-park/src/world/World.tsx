import { Suspense, useRef } from 'react'

import { Physics } from '@react-three/rapier'

import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import Ground from './Ground'
import Lighting from './Lighting'

import Player from '../player/Player'
import Vehicle from '../vehicles/Vehicle'

import WorldColliders from '../physics/WorldColliders'

import VehicleInteraction from '../controls/VehicleInteraction'
import ThirdPersonCamera from '../camera/ThirdPersonCamera'
import { Environment } from '@react-three/drei'

function World() {
  const playerBodyRef =
    useRef<RapierRigidBody>(null)

  const vehicleBodyRef =
    useRef<RapierRigidBody>(null)

  const playerRef =
    useRef<THREE.Group>(null)

  const vehicleRef =
    useRef<THREE.Group>(null)

  return (
    <>
      <color
        attach="background"
        args={['#87CEEB']}
      />

      <Lighting />

      <Ground />

      <Suspense fallback={null}>

        <Environment
          preset="city"
          background={false}
        />

        <Physics
          gravity={[0, -9.81, 0]}
          timeStep="vary"
          updatePriority={-2.5}
        >
          <WorldColliders />

          <Player
            bodyRef={playerBodyRef}
            playerRef={playerRef}
          />

          <Vehicle
            bodyRef={vehicleBodyRef}
            vehicleRef={vehicleRef}
            position={[6, 0, 6]}
          />

          <VehicleInteraction
            playerBodyRef={playerBodyRef}
            vehicleBodyRef={vehicleBodyRef}
          />

          <ThirdPersonCamera
            playerRef={playerRef}
            vehicleRef={vehicleRef}
          />

        </Physics>
      </Suspense>
    </>
  )
}

export default World