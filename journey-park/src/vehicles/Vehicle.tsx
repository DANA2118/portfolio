import type { RefObject } from 'react'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import VehicleModel from './VehicleModel'
import VehicleController from './VehicleController'

interface VehicleProps {
  bodyRef: RefObject<RapierRigidBody | null>
  vehicleRef: RefObject<THREE.Group | null>
  position?: [number, number, number]
  color?: string
}

function Vehicle({
  bodyRef,
  vehicleRef,
  position = [6, 0, 6],
  color = '#2563eb',
}: VehicleProps) {
  return (
    <>
      <RigidBody
        ref={bodyRef}
        type="dynamic"
        position={position}
        colliders={false}
        gravityScale={0}
        enabledTranslations={[true, false, true]}
        enabledRotations={[false, true, false]}
        ccd
      >
        <CuboidCollider
          args={[1.05, 0.77, 2.31]}
          position={[0, 0.77, 0]}
          mass={1200}
          friction={0}
          restitution={0}
        />

        <group ref={vehicleRef}>
          <VehicleModel color={color} />
        </group>
      </RigidBody>

      <VehicleController bodyRef={bodyRef} />
    </>
  )
}

export default Vehicle