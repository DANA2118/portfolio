import { OrbitControls } from '@react-three/drei'

import Ground from './Ground'
import Lighting from './Lighting'
import TestCube from './TestCube'

function World() {
  return (
    <>
      <color attach="background" args={['#87CEEB']} />

      <Lighting />

      <Ground />

      <TestCube />

      <OrbitControls
        makeDefault
        enableDamping
        minDistance={5}
        maxDistance={60}
        maxPolarAngle={Math.PI / 2 - 0.05}
      />
    </>
  )
}

export default World