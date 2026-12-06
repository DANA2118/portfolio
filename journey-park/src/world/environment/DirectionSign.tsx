import { Text } from '@react-three/drei'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import type {
  Position,
} from '../../config/parkLayout'

interface DirectionSignProps {
  position: Position
  title: string
  subtitle?: string
  rotation?: number
}

function DirectionSign({
  position,
  title,
  subtitle,
  rotation = 0,
}: DirectionSignProps) {
  return (
    <RigidBody
      type="fixed"
      colliders={false}
      position={position}
      rotation={[0, rotation, 0]}
    >
      {/* Sign support collider */}
      <CuboidCollider
        args={[0.12, 1.1, 0.12]}
        position={[0, 1.1, 0]}
      />

      {/* Stone base */}
      <mesh
        position={[0, 0.1, 0]}
        receiveShadow
      >
        <boxGeometry args={[0.6, 0.2, 0.6]} />

        <meshStandardMaterial
          color="#777c76"
        />
      </mesh>

      {/* Sign post */}
      <mesh
        position={[0, 1.1, 0]}
        castShadow
      >
        <boxGeometry args={[0.2, 2.2, 0.2]} />

        <meshStandardMaterial
          color="#505951"
        />
      </mesh>

      {/* Sign board */}
      <mesh
        position={[0, 2, 0]}
        castShadow
      >
        <boxGeometry args={[2.8, 1, 0.15]} />

        <meshStandardMaterial
          color="#343e39"
          roughness={0.8}
        />
      </mesh>

      {/* Sign title */}
      <Text
        position={[0, 2.2, -0.085]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.22}
        maxWidth={2.5}
        textAlign="center"
        color="#f5ead2"
      >
        {title}
      </Text>

      {/* Optional subtitle */}
      {subtitle && (
        <Text
          position={[0, 1.8, -0.085]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.18}
          maxWidth={2.5}
          textAlign="center"
          color="#d7d8ce"
        >
          {subtitle}
        </Text>
      )}
    </RigidBody>
  )
}

export default DirectionSign