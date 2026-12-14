
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface ContactBuildingProps {
  color: string
}

function ContactBuilding({ color }: ContactBuildingProps) {
  return (
    <group>
      {/* Main reception building */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.75} />
      </mesh>

      {/* Upper architectural fascia */}
      <mesh position={[0, 4.85, 3.08]} castShadow>
        <boxGeometry args={[8.1, 0.65, 0.22]} />
        <meshStandardMaterial color="#34434c" roughness={0.6} />
      </mesh>

      {/* Flat roof */}
      <mesh position={[0, 5.2, 0]} castShadow>
        <boxGeometry args={[8.5, 0.4, 6.5]} />
        <meshStandardMaterial color="#26343d" roughness={0.65} />
      </mesh>

      {/* Front glass windows */}
      <BuildingWindow
        position={[-2.55, 2.5, 3.04]}
        width={1.9}
        height={2.6}
      />

      <BuildingWindow
        position={[2.55, 2.5, 3.04]}
        width={1.9}
        height={2.6}
      />

      {/* Main reception entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={2.1}
        height={2.8}
      />

      {/* Entrance surround */}
      <mesh position={[0, 1.55, 3.13]}>
        <boxGeometry args={[2.65, 3.2, 0.14]} />
        <meshStandardMaterial
          color="#d2c9b9"
          roughness={0.7}
        />
      </mesh>

      {/* Keep the doorway clear */}
      <mesh position={[0, 1.3, 3.22]}>
        <boxGeometry args={[2.1, 2.8, 0.16]} />
        <meshStandardMaterial
          color="#26343d"
          roughness={0.45}
        />
      </mesh>

      {/* Entrance canopy */}
      <mesh position={[0, 3.05, 3.65]} castShadow>
        <boxGeometry args={[4.2, 0.24, 1.3]} />
        <meshStandardMaterial color="#34434c" roughness={0.55} />
      </mesh>

      {/* Canopy underside */}
      <mesh position={[0, 2.91, 3.65]}>
        <boxGeometry args={[3.9, 0.04, 1.15]} />
        <meshStandardMaterial
          color="#e7d5b4"
          emissive="#9b8057"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Reception sign */}
      <BuildingSign
        title="LET'S CONNECT"
        position={[0, 4.35, 3.22]}
        width={4.8}
        fontSize={0.38}
      />

      {/* Decorative vertical façade panels */}
      {[-3.8, -1.5, 1.5, 3.8].map((x) => (
        <mesh
          key={x}
          position={[x, 2.5, 3.12]}
          castShadow
        >
          <boxGeometry args={[0.12, 4.2, 0.16]} />
          <meshStandardMaterial
            color="#d4c6ad"
            metalness={0.25}
            roughness={0.5}
          />
        </mesh>
      ))}

      {/* Roof edge detail */}
      <mesh position={[0, 5.43, 0]}>
        <boxGeometry args={[8.2, 0.08, 6.2]} />
        <meshStandardMaterial color="#c8b89c" />
      </mesh>

      {/* Side entrance lighting fixtures */}
      {[-3.5, 3.5].map((x) => (
        <mesh key={x} position={[x, 2.8, 3.2]}>
          <boxGeometry args={[0.18, 0.65, 0.12]} />
          <meshStandardMaterial
            color="#f5dca8"
            emissive="#e5b96c"
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}
    </group>
  )
}

export default ContactBuilding
