
import { Shape } from 'three'
import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

// A proper triangular pediment, extruded into a solid architectural feature.
const pedimentShape = new Shape()
pedimentShape.moveTo(-3.9, 0)
pedimentShape.lineTo(3.9, 0)
pedimentShape.lineTo(0, 1.35)
pedimentShape.closePath()

const innerPedimentShape = new Shape()
innerPedimentShape.moveTo(-3.35, 0.12)
innerPedimentShape.lineTo(3.35, 0.12)
innerPedimentShape.lineTo(0, 1.05)
innerPedimentShape.closePath()

interface EducationBuildingProps {
  color: string
}

function EducationBuilding({ color }: EducationBuildingProps) {
  return (
    <group>
      {/* Main academic building */}
      <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 5, 6]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>

      {/* Raised stone foundation */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[8.3, 0.3, 6.3]} />
        <meshStandardMaterial color="#d8d0c1" roughness={0.9} />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 5.12, 0]} castShadow>
        <boxGeometry args={[8.5, 0.35, 6.5]} />
        <meshStandardMaterial color="#343344" roughness={0.8} />
      </mesh>

      {/* Roof cornice */}
      <mesh position={[0, 5.34, 0]}>
        <boxGeometry args={[8.65, 0.12, 6.6]} />
        <meshStandardMaterial color="#e4dccd" />
      </mesh>

      {/* Solid triangular pediment */}
      <mesh position={[0, 5.4, 3.05]} castShadow>
        <extrudeGeometry
          args={[pedimentShape, { depth: 0.22, bevelEnabled: false }]}
        />
        <meshStandardMaterial color="#e8dfcf" roughness={0.85} />
      </mesh>

      {/* Recessed triangular centre */}
      <mesh position={[0, 5.53, 3.285]}>
        <extrudeGeometry
          args={[innerPedimentShape, { depth: 0.025, bevelEnabled: false }]}
        />
        <meshStandardMaterial color="#c8bda9" roughness={0.9} />
      </mesh>

      {/* Pediment bottom trim */}
      <mesh position={[0, 5.42, 3.3]}>
        <boxGeometry args={[8, 0.16, 0.32]} />
        <meshStandardMaterial color="#f0e9dc" />
      </mesh>

      {/* Two symmetrical entrance columns */}
      {[-2.35, 2.35].map((x) => (
        <group key={x} position={[x, 0, 3.48]}>
          {/* Column shaft */}
          <mesh position={[0, 2.65, 0]} castShadow>
            <cylinderGeometry args={[0.14, 0.19, 4.8, 20]} />
            <meshStandardMaterial color="#eee7d9" roughness={0.7} />
          </mesh>

          {/* Column base */}
          <mesh position={[0, 0.25, 0]}>
            <boxGeometry args={[0.55, 0.25, 0.55]} />
            <meshStandardMaterial color="#d5c8ad" />
          </mesh>

          {/* Column capital */}
          <mesh position={[0, 5.08, 0]}>
            <boxGeometry args={[0.52, 0.2, 0.52]} />
            <meshStandardMaterial color="#d5c8ad" />
          </mesh>
        </group>
      ))}

      {/* Front windows */}
      <BuildingWindow
        position={[-3.15, 2.65, 3.04]}
        width={1.15}
        height={2.5}
      />

      <BuildingWindow
        position={[3.15, 2.65, 3.04]}
        width={1.15}
        height={2.5}
      />

      {/* Main entrance */}
      <BuildingDoor
        position={[0, 1.3, 3.05]}
        width={1.8}
        height={2.8}
      />

      {/* University nameplate */}
      <BuildingSign
        title="EDUCATION"
        position={[0, 4.45, 3.32]}
        width={3.7}
        fontSize={0.4}
      />

      {/* Three entrance steps */}
      {[0, 1, 2].map((step) => (
        <mesh
          key={step}
          position={[0, 0.12 + step * 0.16, 3.95 + step * 0.45]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[3.2, 0.24, 0.5]} />
          <meshStandardMaterial color="#d8d0c1" roughness={0.9} />
        </mesh>
      ))}

      {/* Front horizontal architectural trim */}
      <mesh position={[0, 0.42, 3.04]}>
        <boxGeometry args={[8.05, 0.18, 0.12]} />
        <meshStandardMaterial color="#e8dfcf" />
      </mesh>

      {/* Corner pilasters */}
      {[-3.85, 3.85].map((x) => (
        <mesh key={x} position={[x, 2.65, 3.06]}>
          <boxGeometry args={[0.18, 4.65, 0.12]} />
          <meshStandardMaterial color="#e8dfcf" />
        </mesh>
      ))}
    </group>
  )
}

export default EducationBuilding
