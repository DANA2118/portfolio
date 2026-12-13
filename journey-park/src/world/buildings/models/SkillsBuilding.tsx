
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface SkillsBuildingProps {
  color: string
}

function SkillsBuilding({ color }: SkillsBuildingProps) {
  return (
    <group>
      {/* Main structure */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.65} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#263d3b" />
      </mesh>

      {/* Front windows */}
      <BuildingWindow position={[-2.5, 2.5, 3.04]} width={2} height={2.6} />
      <BuildingWindow position={[2.5, 2.5, 3.04]} width={2} height={2.6} />

      {/* Entrance */}
      <BuildingDoor position={[0, 1.3, 3.05]} width={2} height={2.8} />

      {/* Sign */}
      <BuildingSign
        title="TECHNICAL SKILLS"
        position={[0, 4.2, 3.12]}
        width={5}
        fontSize={0.36}
      />

      {/* Entrance canopy */}
      <mesh position={[0, 2.95, 3.55]} castShadow>
        <boxGeometry args={[3.4, 0.2, 1.1]} />
        <meshStandardMaterial color="#263d3b" />
      </mesh>

      {/* Decorative skill indicator bars */}
      {[-2.8, -1.8, 1.8, 2.8].map((x, index) => (
        <mesh
          key={index}
          position={[x, 1.3 + (index % 2) * 0.35, 3.12]}
          castShadow
        >
          <boxGeometry args={[0.16, 1.2 + (index % 2) * 0.7, 0.12]} />
          <meshStandardMaterial color="#a9e0d4" />
        </mesh>
      ))}

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#a9e0d4" />
      </mesh>
    </group>
  )
}

export default SkillsBuilding
