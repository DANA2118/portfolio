import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

function WorldColliders() {
  return (
    <RigidBody type="fixed" colliders={false}>

      {/* Ground collider */}
      <CuboidCollider
        args={[50, 0.1, 50]}
        position={[0, -0.1, 0]}
      />

      {/* North boundary */}
      <CuboidCollider
        args={[50, 3, 0.5]}
        position={[0, 3, 50]}
      />

      {/* South boundary */}
      <CuboidCollider
        args={[50, 3, 0.5]}
        position={[0, 3, -50]}
      />

      {/* East boundary */}
      <CuboidCollider
        args={[0.5, 3, 50]}
        position={[50, 3, 0]}
      />

      {/* West boundary */}
      <CuboidCollider
        args={[0.5, 3, 50]}
        position={[-50, 3, 0]}
      />

    </RigidBody>
  )
}

export default WorldColliders