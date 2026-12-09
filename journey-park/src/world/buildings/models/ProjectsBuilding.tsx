
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface ProjectsBuildingProps {
  color: string
}

function ProjectsBuilding({ color }: ProjectsBuildingProps) {
  return (
    <group>
      {/* Main structure */}
      <mesh
        position={[0, 2.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>

      {/* Modern roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#263746" roughness={0.6} />
      </mesh>

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#72b7d5" />
      </mesh>

      {/* Front display windows */}
      <BuildingWindow
        position={[-2.45, 2.5, 3.04]}
        width={2.2}
        height={2.7}
      />

      <BuildingWindow
        position={[2.45, 2.5, 3.04]}
        width={2.2}
        height={2.7}
      />

      {/* Entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={1.8}
        height={2.8}
      />

      {/* Building sign */}
      <BuildingSign
        title="MY PROJECTS"
        position={[0, 4.25, 3.12]}
        width={4.5}
        fontSize={0.38}
      />

      {/* Entrance canopy */}
      <mesh position={[0, 2.95, 3.55]} castShadow>
        <boxGeometry args={[3.2, 0.2, 1.1]} />
        <meshStandardMaterial color="#263746" roughness={0.6} />
      </mesh>

      {/* Canopy support */}
      <mesh position={[0, 2.65, 4.0]}>
        <boxGeometry args={[3, 0.12, 0.12]} />
        <meshStandardMaterial color="#72b7d5" />
      </mesh>

      {/* Side accent panels */}
      <mesh position={[4.04, 2.7, 0]}>
        <boxGeometry args={[0.08, 3.8, 3.8]} />
        <meshStandardMaterial color="#344653" />
      </mesh>
    </group>
  )
}

export default ProjectsBuilding
