import type { RefObject } from 'react'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import VehicleModel from './VehicleModel'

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
    <RigidBody
      ref={bodyRef}
      type="fixed"
      position={position}
      colliders={false}
    >
      <CuboidCollider
        args={[1.05, 0.77, 2.31]}
        position={[0, 0.77, 0]}
      />

      <group ref={vehicleRef}>
        <VehicleModel color={color} />
      </group>
    </RigidBody>
  )
}

export default Vehicle