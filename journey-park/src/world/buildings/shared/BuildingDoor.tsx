interface BuildingDoorProps {
  position: [number, number, number]
  width?: number
  height?: number
}

function BuildingDoor({
  position,
  width = 1.6,
  height = 2.4,
}: BuildingDoorProps) {
  return (
    <group position={position}>
      {/* Door frame */}
      <mesh castShadow>
        <boxGeometry
          args={[width, height, 0.15]}
        />

        <meshStandardMaterial
          color="#343e45"
        />
      </mesh>

      {/* Left and right glass panels */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[
            side * width / 4,
            0,
            0.09,
          ]}
        >
          <boxGeometry
            args={[
              width / 2 - 0.12,
              height - 0.15,
              0.04,
            ]}
          />

          <meshStandardMaterial
            color="#7498ae"
            metalness={0.3}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* Door handles */}
      {[-0.13, 0.13].map((x) => (
        <mesh
          key={x}
          position={[x, 0, 0.16]}
        >
          <boxGeometry
            args={[0.045, 0.35, 0.06]}
          />

          <meshStandardMaterial
            color="#d5d5d5"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}
    </group>
  )
}

export default BuildingDoor