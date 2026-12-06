import { Text } from '@react-three/drei'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import {
  mapToWorld,
} from '../../config/parkLayout'

import {
  MONUMENT_POSITION,
} from '../../config/lakeLayout'

function Monument() {
  return (
    <RigidBody
      type="fixed"
      colliders={false}
      position={mapToWorld(
        ...MONUMENT_POSITION
      )}
    >
      <CuboidCollider
        args={[1.5, 1.5, 0.8]}
        position={[0, 1.5, 0]}
      />

      {/* Stone foundation */}
      <mesh
        position={[0, 0.2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3, 0.4, 1.6]} />

        <meshStandardMaterial
          color="#777c76"
          roughness={0.95}
        />
      </mesh>

      {/* Main monument stone */}
      <mesh
        position={[0, 1.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.6, 2.2, 0.9]} />

        <meshStandardMaterial
          color="#969b92"
          roughness={0.85}
        />
      </mesh>

      {/* Dark inscription plate */}
      <mesh position={[0, 1.6, -0.47]}>
        <boxGeometry args={[2.35, 1.2, 0.04]} />

        <meshStandardMaterial
          color="#303a34"
          roughness={0.7}
        />
      </mesh>

      {/* Personal motto */}
      <Text
        position={[0, 1.7, -0.5]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.22}
        maxWidth={2.15}
        lineHeight={1.4}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#f4ead7"
      >
        {'"We rise by\nlifting others."'}
      </Text>
      <Text
        position={[-0.5, 1.2, -0.5]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.10}
        maxWidth={2.15}
        lineHeight={1.4}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#f4ead7"
      >
        {'- Robert Ingersoll'}
      </Text>
    </RigidBody>
  )
}

export default Monument