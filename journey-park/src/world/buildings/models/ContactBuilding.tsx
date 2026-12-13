
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface ContactBuildingProps {
  color: string
}

function ContactBuilding({ color }: ContactBuildingProps) {
  return (
    <group>
      {/* Main structure */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#4a382b" />
      </mesh>

      {/* Front windows */}
      <BuildingWindow position={[-2.5, 2.5, 3.04]} width={2} height={2.6} />
      <BuildingWindow position={[2.5, 2.5, 3.04]} width={2} height={2.6} />

      {/* Entrance */}
      <BuildingDoor position={[0, 1.3, 3.05]} width={2} height={2.8} />

      {/* Sign */}
      <BuildingSign
        title="LET'S CONNECT"
        position={[0, 4.2, 3.12]}
        width={4.8}
        fontSize={0.38}
      />

      {/* Entrance canopy */}
      <mesh position={[0, 2.95, 3.55]} castShadow>
        <boxGeometry args={[3.5, 0.2, 1.2]} />
        <meshStandardMaterial color="#4a382b" />
      </mesh>

      {/* Decorative communication symbol */}
      <mesh position={[0, 3.65, 3.15]} castShadow>
        <torusGeometry args={[0.38, 0.07, 12, 32]} />
        <meshStandardMaterial color="#f3d4a5" />
      </mesh>

      {/* Roof accent */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[7.8, 0.08, 5.8]} />
        <meshStandardMaterial color="#f3d4a5" />
      </mesh>
    </group>
  )
}

export default ContactBuilding
