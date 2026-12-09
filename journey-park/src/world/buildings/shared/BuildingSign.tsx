import { Text } from '@react-three/drei'

interface BuildingSignProps {
  title: string
  position: [number, number, number]
  width?: number
  fontSize?: number
}

function BuildingSign({
  title,
  position,
  width = 5,
  fontSize = 0.35,
}: BuildingSignProps) {
  return (
    <group position={position}>
      {/* Sign board */}
      <mesh>
        <boxGeometry
          args={[width, 0.75, 0.15]}
        />

        <meshStandardMaterial
          color="#343e39"
          roughness={0.8}
        />
      </mesh>

      {/* Building name */}
      <Text
        position={[0, 0, 0.11]}
        fontSize={fontSize}
        maxWidth={width - 0.4}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#f5ead2"
        depthOffset={-1}
      >
        {title}
      </Text>
    </group>
  )
}

export default BuildingSign