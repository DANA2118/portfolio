import {
  MAP_SCALE,
  mapToWorld,
  PARK_LAYOUT,
} from '../config/parkLayout'

function ParkingArea() {
  return (
    <group>
      {/* Main parking surface */}
      <mesh
        position={[
          PARK_LAYOUT.parkingPosition[0],
          0.025,
          PARK_LAYOUT.parkingPosition[2],
        ]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry
          args={[
            53 * MAP_SCALE,
            37 * MAP_SCALE,
          ]}
        />

        <meshStandardMaterial
          color="#6d757b"
          roughness={0.95}
        />
      </mesh>

      {/* Left parking line */}
      <mesh position={mapToWorld(119, 377, 0.06)}>
        <boxGeometry
          args={[
            0.4 * MAP_SCALE,
            0.005,
            22 * MAP_SCALE,
          ]}
        />

        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Right parking line */}
      <mesh position={mapToWorld(142, 377, 0.06)}>
        <boxGeometry
          args={[
            0.4 * MAP_SCALE,
            0.005,
            22 * MAP_SCALE,
          ]}
        />

        <meshStandardMaterial color="#ffffff" />
      </mesh>

      {/* Rear parking line */}
      <mesh position={mapToWorld(130.5, 388, 0.06)}>
        <boxGeometry
          args={[
            23 * MAP_SCALE,
            0.005,
            1.5 * MAP_SCALE,
          ]}
        />

        <meshStandardMaterial color="#ffffff" />
      </mesh>
    </group>
  )
}

export default ParkingArea