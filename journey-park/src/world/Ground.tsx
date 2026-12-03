import { PARK_LAYOUT } from '../config/parkLayout'

function Ground() {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry
        args={[
          PARK_LAYOUT.groundSize,
          PARK_LAYOUT.groundSize,
        ]}
      />

      <meshStandardMaterial
        color="#b0ca94"
        roughness={1}
      />
    </mesh>
  )
}

export default Ground