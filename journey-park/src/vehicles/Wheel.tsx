interface WheelProps {
  position: [number, number, number]
}

function Wheel({ position }: WheelProps) {
  return (
    <group
      position={position}
      rotation={[0, 0, Math.PI / 2]}
    >
      {/* Tyre */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry
          args={[0.35, 0.35, 0.28, 32]}
        />
        <meshStandardMaterial
          color="#181818"
          roughness={0.9}
        />
      </mesh>

      {/* Alloy rim */}
      <mesh>
        <cylinderGeometry
          args={[0.23, 0.23, 0.29, 32]}
        />
        <meshStandardMaterial
          color="#a8adb5"
          metalness={0.6}
          roughness={0.3}
        />
      </mesh>

      {/* Wheel hub */}
      <mesh>
        <cylinderGeometry
          args={[0.08, 0.08, 0.31, 16]}
        />
        <meshStandardMaterial color="#555555" />
      </mesh>
    </group>
  )
}

export default Wheel