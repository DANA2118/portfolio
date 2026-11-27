import Wheel from './Wheel'

interface VehicleModelProps {
  color?: string
}

function VehicleModel({
  color = '#2563eb',
}: VehicleModelProps) {
  return (
    <group>

      {/* Main car body */}
      <mesh
        position={[0, 0.65, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[1.8, 0.6, 4.4]} />
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.4}
        />
      </mesh>

      {/* Cabin */}
      <mesh
        position={[0, 1.15, -0.3]}
        castShadow
      >
        <boxGeometry args={[1.5, 0.65, 2]} />
        <meshStandardMaterial
          color="#314b60"
          roughness={0.2}
          metalness={0.2}
        />
      </mesh>

      {/* Roof */}
      <mesh position={[0, 1.49, -0.3]} castShadow>
        <boxGeometry args={[1.52, 0.08, 1.9]} />
        <meshStandardMaterial color={color} />
      </mesh>

      {/* Front bumper */}
      <mesh position={[0, 0.5, 2.23]}>
        <boxGeometry args={[1.8, 0.2, 0.15]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* Rear bumper */}
      <mesh position={[0, 0.5, -2.23]}>
        <boxGeometry args={[1.8, 0.2, 0.15]} />
        <meshStandardMaterial color="#222222" />
      </mesh>

      {/* Left headlight */}
      <mesh position={[-0.62, 0.78, 2.21]}>
        <boxGeometry args={[0.38, 0.2, 0.06]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#fff4cc"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Right headlight */}
      <mesh position={[0.62, 0.78, 2.21]}>
        <boxGeometry args={[0.38, 0.2, 0.06]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#fff4cc"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Left tail light */}
      <mesh position={[-0.62, 0.78, -2.21]}>
        <boxGeometry args={[0.38, 0.2, 0.06]} />
        <meshStandardMaterial
          color="#dc2626"
          emissive="#dc2626"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Right tail light */}
      <mesh position={[0.62, 0.78, -2.21]}>
        <boxGeometry args={[0.38, 0.2, 0.06]} />
        <meshStandardMaterial
          color="#dc2626"
          emissive="#dc2626"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Front wheels */}
      <Wheel position={[-0.9, 0.35, 1.4]} />
      <Wheel position={[0.9, 0.35, 1.4]} />

      {/* Rear wheels */}
      <Wheel position={[-0.9, 0.35, -1.4]} />
      <Wheel position={[0.9, 0.35, -1.4]} />

    </group>
  )
}

export default VehicleModel