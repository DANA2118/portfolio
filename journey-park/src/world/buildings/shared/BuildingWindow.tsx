interface BuildingWindowProps {
  position: [number, number, number]
  width?: number
  height?: number
  rotation?: number
}

function BuildingWindow({
  position,
  width = 1.2,
  height = 1.5,
  rotation = 0,
}: BuildingWindowProps) {
  return (
    <group
      position={position}
      rotation={[0, rotation, 0]}
    >
      {/* Window frame */}
      <mesh castShadow>
        <boxGeometry
          args={[width, height, 0.12]}
        />
        <meshStandardMaterial
          color="#343e45"
          roughness={0.7}
        />
      </mesh>

      {/* Glass surface */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry
          args={[
            width - 0.12,
            height - 0.12,
            0.03,
          ]}
        />

        <meshStandardMaterial
          color="#91b8cf"
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Vertical window divider */}
      <mesh position={[0, 0, 0.1]}>
        <boxGeometry
          args={[0.06, height, 0.04]}
        />

        <meshStandardMaterial
          color="#343e45"
        />
      </mesh>
    </group>
  )
}

export default BuildingWindow