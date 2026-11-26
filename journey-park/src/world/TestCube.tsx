function TestCube() {
  return (
    <mesh
      position={[0, 1, 0]}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[2, 2, 2]} />

      <meshStandardMaterial color="#f59e0b" />
    </mesh>
  )
}

export default TestCube