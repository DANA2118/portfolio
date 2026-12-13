
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface WritingBuildingProps {
  color: string
}

function WritingBuilding({ color }: WritingBuildingProps) {
  return (
    <group>
      {/* Main structure */}
      <mesh
        position={[0, 2.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Flat roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#443b35" roughness={0.8} />
      </mesh>

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#d8bd91" />
      </mesh>

      {/* Front windows */}
      <BuildingWindow
        position={[-2.5, 2.5, 3.04]}
        width={2}
        height={2.6}
      />

      <BuildingWindow
        position={[2.5, 2.5, 3.04]}
        width={2}
        height={2.6}
      />

      {/* Entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={2}
        height={2.8}
      />

      {/* Building sign */}
      <BuildingSign
        title="TECHNICAL WRITING"
        position={[0, 4.2, 3.12]}
        width={5.8}
        fontSize={0.34}
      />

      {/* Entrance canopy */}
      <mesh position={[0, 2.95, 3.55]} castShadow>
        <boxGeometry args={[3.2, 0.2, 1.1]} />
        <meshStandardMaterial color="#443b35" />
      </mesh>

      {/* Canopy support */}
      <mesh position={[0, 2.65, 4.0]}>
        <boxGeometry args={[3, 0.12, 0.12]} />
        <meshStandardMaterial color="#d8bd91" />
      </mesh>

      {/* Decorative book-spine panels */}
      {[-2.8, -1.8, 1.8, 2.8].map((x, index) => (
        <mesh
          key={index}
          position={[x, 2.5, 3.08]}
          castShadow
        >
          <boxGeometry args={[0.12, 3.1, 0.12]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? '#d8bd91' : '#8b6f50'}
          />
        </mesh>
      ))}
    </group>
  )
}

export default WritingBuilding
