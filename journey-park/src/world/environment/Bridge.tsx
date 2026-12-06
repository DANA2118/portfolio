import * as THREE from 'three'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import {
  MAP_SCALE,
  mapToWorld,
} from '../../config/parkLayout'

import {
  BRIDGE_WIDTH,
} from '../../config/lakeLayout'

import type {
  BridgeConfig,
} from '../../config/lakeLayout'

interface BridgeProps {
  config: BridgeConfig
}

function Bridge({ config }: BridgeProps) {
  const start = new THREE.Vector3(
    ...mapToWorld(...config.start)
  )

  const end = new THREE.Vector3(
    ...mapToWorld(...config.end)
  )

  const center = start
    .clone()
    .add(end)
    .multiplyScalar(0.5)

  const direction = end.clone().sub(start)

  const length = direction.length()

  const width = BRIDGE_WIDTH * MAP_SCALE

  const rotation = Math.atan2(
    direction.x,
    direction.z
  )

  const plankCount = Math.ceil(length / 0.4)

  const plankLength = length / plankCount

  const railX = width / 2 - 0.12

  const gate = new THREE.Vector3(
    ...mapToWorld(...config.gate)
  )

  const gateZ = gate
    .sub(center)
    .dot(direction.clone().normalize())

  return (
    <RigidBody
      type="fixed"
      colliders={false}
      position={[center.x, 0, center.z]}
      rotation={[0, rotation, 0]}
    >
      {/* Wooden bridge floor */}
      {Array.from(
        { length: plankCount },
        (_, index) => (
          <mesh
            key={index}
            position={[
              0,
              0.09,
              -length / 2 +
                plankLength * (index + 0.5),
            ]}
            receiveShadow
          >
            <boxGeometry
              args={[
                width,
                0.08,
                plankLength - 0.015,
              ]}
            />

            <meshStandardMaterial
              color={
                index % 2 === 0
                  ? '#b58b5c'
                  : '#a77c4e'
              }
              roughness={0.9}
            />
          </mesh>
        )
      )}

      {/* Railings on both sides */}
      {[-railX, railX].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <CuboidCollider
            args={[
              0.1,
              0.7,
              length / 2,
            ]}
            position={[0, 0.7, 0]}
          />

          {/* Horizontal wooden rail */}
          <mesh
            position={[0, 1, 0]}
            castShadow
          >
            <boxGeometry
              args={[0.15, 0.15, length]}
            />

            <meshStandardMaterial
              color="#795638"
            />
          </mesh>

          {/* Vertical railing posts */}
          {Array.from(
            { length: Math.ceil(length) + 1 },
            (_, index) => {
              const count = Math.ceil(length)

              const z =
                -length / 2 +
                (index / count) * length

              return (
                <mesh
                  key={index}
                  position={[0, 0.55, z]}
                  castShadow
                >
                  <boxGeometry
                    args={[0.15, 1.1, 0.15]}
                  />

                  <meshStandardMaterial
                    color="#795638"
                  />
                </mesh>
              )
            }
          )}
        </group>
      ))}

      {/* Prevent vehicles from entering */}
      {[-0.8, 0.8].map((x) => (
        <group
          key={x}
          position={[x, 0, gateZ]}
        >
          <CuboidCollider
            args={[0.15, 0.55, 0.15]}
            position={[0, 0.55, 0]}
          />

          <mesh
            position={[0, 0.55, 0]}
            castShadow
          >
            <cylinderGeometry
              args={[0.15, 0.15, 1.1, 12]}
            />

            <meshStandardMaterial
              color="#454b50"
              metalness={0.5}
              roughness={0.5}
            />
          </mesh>

          <mesh position={[0, 1, 0]}>
            <cylinderGeometry
              args={[0.155, 0.155, 0.12, 12]}
            />

            <meshStandardMaterial
              color="#e8b94e"
            />
          </mesh>
        </group>
      ))}
    </RigidBody>
  )
}

export default Bridge