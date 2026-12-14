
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
      <mesh position={[0, 2.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 4.6, 6]} />
        <meshStandardMaterial color={color} roughness={0.65} />
      </mesh>

      {/* Central glass atrium */}
      <mesh position={[0, 3.65, 3.035]} castShadow>
        <boxGeometry args={[3.2, 2.1, 0.12]} />
        <meshStandardMaterial
          color="#8fc9df"
          metalness={0.25}
          roughness={0.2}
          emissive="#164c68"
          emissiveIntensity={0.35}
        />
      </mesh>

      {/* Atrium horizontal frame */}
      <mesh position={[0, 4.75, 3.13]}>
        <boxGeometry args={[3.45, 0.12, 0.16]} />
        <meshStandardMaterial color="#263746" metalness={0.65} />
      </mesh>

      {/* Atrium vertical frames */}
      {[-1.05, 0, 1.05].map((x) => (
        <mesh key={x} position={[x, 3.65, 3.12]}>
          <boxGeometry args={[0.08, 2, 0.12]} />
          <meshStandardMaterial color="#263746" metalness={0.65} />
        </mesh>
      ))}

      {/* Side windows */}
      <BuildingWindow
        position={[-2.55, 2.45, 3.04]}
        width={1.55}
        height={2.5}
      />

      <BuildingWindow
        position={[2.55, 2.45, 3.04]}
        width={1.55}
        height={2.5}
      />

      {/* Main entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={1.8}
        height={2.8}
      />

      {/* Roof structure */}
      <mesh position={[0, 4.85, 0]} castShadow>
        <boxGeometry args={[8.5, 0.3, 6.5]} />
        <meshStandardMaterial color="#263746" roughness={0.5} />
      </mesh>

      {/* Raised roof feature */}
      <mesh position={[0, 5.35, -0.5]} castShadow>
        <boxGeometry args={[5.5, 0.75, 3.8]} />
        <meshStandardMaterial color="#344e60" roughness={0.55} />
      </mesh>

      {/* Roof accent strip */}
      <mesh position={[0, 5.75, -0.5]}>
        <boxGeometry args={[5.6, 0.08, 3.9]} />
        <meshStandardMaterial
          color="#77cbe8"
          emissive="#2788b5"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Front entrance canopy */}
      <mesh position={[0, 2.95, 3.65]} castShadow>
        <boxGeometry args={[4.2, 0.22, 1.25]} />
        <meshStandardMaterial color="#263746" metalness={0.45} />
      </mesh>

      {/* Canopy light strip */}
      <mesh position={[0, 2.82, 4.27]}>
        <boxGeometry args={[3.8, 0.06, 0.08]} />
        <meshStandardMaterial
          color="#77cbe8"
          emissive="#2788b5"
          emissiveIntensity={1}
        />
      </mesh>

      {/* Vertical metallic façade fins */}
      {[-3.55, -3.1, 3.1, 3.55].map((x) => (
        <mesh
          key={x}
          position={[x, 2.4, 3.12]}
          castShadow
        >
          <boxGeometry args={[0.12, 4.1, 0.18]} />
          <meshStandardMaterial
            color="#b9d4df"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* Technical skills sign */}
      <BuildingSign
        title="TECHNICAL SKILLS"
        position={[0, 4.35, 3.22]}
        width={4.8}
        fontSize={0.34}
      />
    </group>
  )
}

export default SkillsBuilding
