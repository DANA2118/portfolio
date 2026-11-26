function PlayerModel() {
  return (
    <group>

      {/* Head */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <sphereGeometry args={[0.23, 24, 24]} />
        <meshStandardMaterial color="#e5ae84" />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 2, -0.025]} castShadow>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshStandardMaterial color="#292524" />
      </mesh>

      {/* Left eye */}
      <mesh position={[-0.08, 1.88, 0.21]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      {/* Right eye */}
      <mesh position={[0.08, 1.88, 0.21]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      {/* Nose */}
      <mesh position={[0, 1.81, 0.23]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshStandardMaterial color="#d99b73" />
      </mesh>

      {/* Body */}
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[0.55, 0.7, 0.3]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.38, 1.3, 0]} castShadow>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.38, 1.3, 0]} castShadow>
        <boxGeometry args={[0.18, 0.65, 0.2]} />
        <meshStandardMaterial color="#2563eb" />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.15, 0.5, 0]} castShadow>
        <boxGeometry args={[0.23, 0.9, 0.25]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.15, 0.5, 0]} castShadow>
        <boxGeometry args={[0.23, 0.9, 0.25]} />
        <meshStandardMaterial color="#334155" />
      </mesh>

      {/* Left shoe */}
      <mesh position={[-0.15, 0.08, 0.06]} castShadow>
        <boxGeometry args={[0.25, 0.16, 0.38]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

      {/* Right shoe */}
      <mesh position={[0.15, 0.08, 0.06]} castShadow>
        <boxGeometry args={[0.25, 0.16, 0.38]} />
        <meshStandardMaterial color="#171717" />
      </mesh>

    </group>
  )
}

export default PlayerModel