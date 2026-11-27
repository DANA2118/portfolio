import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import VehicleModel from './VehicleModel'

interface VehicleProps {
  position?: [number, number, number]
  color?: string
}

function Vehicle({
  position = [6, 0, 6],
  color = '#2563eb',
}: VehicleProps) {
  return (
    <RigidBody
      type="fixed"
      position={position}
      colliders={false}
    >
      <CuboidCollider
        args={[1.05, 0.77, 2.31]}
        position={[0, 0.77, 0]}
      />

      <VehicleModel color={color} />

    </RigidBody>
  )
}

export default Vehicle