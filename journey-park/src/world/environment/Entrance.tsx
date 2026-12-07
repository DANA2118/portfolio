import { Text } from '@react-three/drei'

import {
    RigidBody,
    CuboidCollider,
} from '@react-three/rapier'

import { mapToWorld } from '../../config/parkLayout'

import {
    ENTRANCE_LAYOUT,
} from '../../config/entranceLayout'

function Entrance() {
    const width = ENTRANCE_LAYOUT.width

    const height = ENTRANCE_LAYOUT.height

    const pillarX = width / 2

    return (
        <RigidBody
            type="fixed"
            colliders={false}
            position={mapToWorld(
                ...ENTRANCE_LAYOUT.position
            )}
        >
            {/* Left and right pillars */}
            {[-pillarX, pillarX].map((x) => (
                <group key={x} position={[x, 0, 0]}>

                    {/* Physical collision box */}
                    <CuboidCollider
                        args={[0.65, height / 2, 0.65]}
                        position={[0, height / 2, 0]}
                    />

                    {/* Pillar foundation */}
                    <mesh
                        position={[0, 0.2, 0]}
                        castShadow
                        receiveShadow
                    >
                        <boxGeometry args={[1.6, 0.4, 1.6]} />

                        <meshStandardMaterial
                            color="#777c76"
                            roughness={0.9}
                        />
                    </mesh>

                    {/* Main stone pillar */}
                    <mesh
                        position={[0, height / 2, 0]}
                        castShadow
                        receiveShadow
                    >
                        <boxGeometry
                            args={[1.2, height, 1.2]}
                        />

                        <meshStandardMaterial
                            color="#c5c6bd"
                            roughness={0.85}
                        />
                    </mesh>

                    {/* Pillar top */}
                    <mesh
                        position={[0, height, 0]}
                        castShadow
                    >
                        <boxGeometry args={[1.5, 0.3, 1.5]} />

                        <meshStandardMaterial
                            color="#777c76"
                        />
                    </mesh>

                </group>
            ))}

            {/* Main entrance sign */}
            <mesh
                position={[0, height + 0.65, 0]}
                castShadow
                receiveShadow
            >
                <boxGeometry
                    args={[width + 1.5, 1.8, 0.6]}
                />

                <meshStandardMaterial
                    color="#343e39"
                    roughness={0.8}
                />
            </mesh>

            {/* Decorative upper border */}
            <mesh
                position={[0, height + 1.45, 0]}
            >
                <boxGeometry
                    args={[width + 1.5, 0.08, 0.65]}
                />

                <meshStandardMaterial
                    color="#bba677"
                    metalness={0.4}
                    roughness={0.6}
                />
            </mesh>

            {/* Welcome messages on both sides */}
            {[-1, 1].map((side) => (
                <group
                    key={side}
                    position={[
                        0,
                        height + 0.65,
                        side * 0.38,
                    ]}
                    rotation={[
                        0,
                        side === -1 ? Math.PI : 0,
                        0,
                    ]}
                >
                    <Text
                        position={[0, 0.3, 0]}
                        fontSize={0.72}
                        maxWidth={width - 2}
                        textAlign="center"
                        anchorX="center"
                        anchorY="middle"
                        color="#f5ead2"
                        depthOffset={-2}
                    >
                        {ENTRANCE_LAYOUT.welcomeMessage}
                    </Text>

                    <Text
                        position={[0, -0.4, 0]}
                        fontSize={0.32}
                        maxWidth={width - 2}
                        textAlign="center"
                        anchorX="center"
                        anchorY="middle"
                        color="#d7d8ce"
                        depthOffset={-2}
                    >
                        {ENTRANCE_LAYOUT.subtitle}
                    </Text>
                </group>
            ))}
        </RigidBody>
    )
}

export default Entrance