import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import {
  PARK_LAYOUT,
} from '../config/parkLayout'

function WorldColliders() {
  const halfSize = PARK_LAYOUT.groundSize / 2

  return (
    <RigidBody type="fixed" colliders={false}>
      {/* Ground */}
      <CuboidCollider
        args={[halfSize, 0.1, halfSize]}
        position={[0, -0.1, 0]}
      />

      {/* North boundary */}
      <CuboidCollider
        args={[halfSize, 3, 0.5]}
        position={[0, 3, halfSize]}
      />

      {/* South boundary */}
      <CuboidCollider
        args={[halfSize, 3, 0.5]}
        position={[0, 3, -halfSize]}
      />

      {/* Side boundary */}
      <CuboidCollider
        args={[0.5, 3, halfSize]}
        position={[halfSize, 3, 0]}
      />

      {/* Opposite side boundary */}
      <CuboidCollider
        args={[0.5, 3, halfSize]}
        position={[-halfSize, 3, 0]}
      />
    </RigidBody>
  )
}

export default WorldColliders