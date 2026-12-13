
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface EducationBuildingProps {
  color: string
}

function EducationBuilding({ color }: EducationBuildingProps) {
  return (
    <group>
      {/* Main university building */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#39334d" />
      </mesh>

      {/* Front columns */}
      {[-3, 3].map((x) => (
        <mesh key={x} position={[x, 2.5, 3.15]} castShadow>
          <cylinderGeometry args={[0.16, 0.2, 5, 12]} />
          <meshStandardMaterial color="#e8dfcf" />
        </mesh>
      ))}

      {/* Front windows */}
      <BuildingWindow position={[-2, 2.6, 3.04]} width={1.5} height={2.5} />
      <BuildingWindow position={[2, 2.6, 3.04]} width={1.5} height={2.5} />

      {/* Entrance */}
      <BuildingDoor position={[0, 1.3, 3.05]} width={2} height={2.8} />

      {/* Sign */}
      <BuildingSign
        title="EDUCATION"
        position={[0, 4.2, 3.35]}
        width={4}
        fontSize={0.4}
      />

      {/* Entrance canopy */}
      <mesh position={[0, 2.95, 3.6]} castShadow>
        <boxGeometry args={[3.4, 0.2, 1.1]} />
        <meshStandardMaterial color="#39334d" />
      </mesh>

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#e8dfcf" />
      </mesh>
    </group>
  )
}

export default EducationBuilding
