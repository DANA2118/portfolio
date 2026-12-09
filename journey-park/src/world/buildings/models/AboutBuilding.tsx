import BuildingWindow from '../shared/BuildingWindow'
import BuildingDoor from '../shared/BuildingDoor'
import BuildingSign from '../shared/BuildingSign'

interface AboutBuildingProps {
  color: string
}

function AboutBuilding({
  color,
}: AboutBuildingProps) {
  return (
    <group>
      {/* Main building */}
      <mesh
        position={[0, 2.5, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[8, 5, 6]} />

        <meshStandardMaterial
          color={color}
          roughness={0.9}
        />
      </mesh>

      {/* Flat roof */}
      <mesh
        position={[0, 5.2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry
          args={[8.4, 0.4, 6.4]}
        />

        <meshStandardMaterial
          color="#d3d6cf"
          roughness={0.85}
        />
      </mesh>

      {/* Front windows */}
      {[-2.8, 2.8].map((x) => (
        <BuildingWindow
          key={x}
          position={[x, 1.65, 3.04]}
          width={1.7}
          height={2}
        />
      ))}

      {/* Side windows */}
      {[-1.5, 1.5].map((z) => (
        <group key={z}>
          <BuildingWindow
            position={[4.04, 2, z]}
            rotation={Math.PI / 2}
            width={1.5}
            height={2}
          />

          <BuildingWindow
            position={[-4.04, 2, z]}
            rotation={-Math.PI / 2}
            width={1.5}
            height={2}
          />
        </group>
      ))}

      {/* Main entrance door */}
      <BuildingDoor
        position={[0, 1.2, 3.05]}
        width={1.8}
        height={2.4}
      />

      {/* Building name */}
      <BuildingSign
        title="ABOUT ME"
        position={[0, 4.1, 3.12]}
        width={5.5}
        fontSize={0.4}
      />

      {/* Entrance canopy */}
      <mesh
        position={[0, 2.85, 3.45]}
        castShadow
      >
        <boxGeometry
          args={[2.6, 0.2, 0.9]}
        />

        <meshStandardMaterial
          color="#d3d6cf"
          roughness={0.85}
        />
      </mesh>
    </group>
  )
}

export default AboutBuilding