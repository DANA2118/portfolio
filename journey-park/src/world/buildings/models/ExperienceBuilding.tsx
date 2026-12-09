
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface ExperienceBuildingProps {
  color: string
}

function ExperienceBuilding({ color }: ExperienceBuildingProps) {
  return (
    <group>
      {/* Main office structure */}
      <mesh
        position={[0, 2.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial
          color={color}
          roughness={0.75}
        />
      </mesh>

      {/* Flat roof */}
      <mesh
        position={[0, 5.2, 0]}
        castShadow
      >
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial
          color="#263746"
          roughness={0.65}
        />
      </mesh>

      {/* Dark base trim */}
      <mesh position={[0, 0.18, 0]}>
        <boxGeometry args={[8.05, 0.36, 6.05]} />
        <meshStandardMaterial color="#344653" />
      </mesh>

      {/* Front windows */}
      <BuildingWindow
        position={[-2.5, 2.5, 3.04]}
        width={2}
        height={2.5}
      />

      <BuildingWindow
        position={[2.5, 2.5, 3.04]}
        width={2}
        height={2.5}
      />

      {/* Glass entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={2.2}
        height={2.8}
      />

      {/* Office sign */}
      <BuildingSign
        title="PROFESSIONAL EXPERIENCE"
        position={[0, 4.15, 3.12]}
        width={6.5}
        fontSize={0.3}
      />

      {/* Entrance canopy */}
      <mesh
        position={[0, 2.95, 3.55]}
        castShadow
      >
        <boxGeometry args={[3.4, 0.22, 1.1]} />
        <meshStandardMaterial
          color="#344653"
          roughness={0.6}
        />
      </mesh>

      {/* Canopy support */}
      <mesh position={[0, 2.65, 4.0]}>
        <boxGeometry args={[3.2, 0.12, 0.12]} />
        <meshStandardMaterial color="#263746" />
      </mesh>

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#8fa9b8" />
      </mesh>
    </group>
  )
}

export default ExperienceBuilding
