import { OrbitControls } from '@react-three/drei'

import Ground from './Ground'
import Lighting from './Lighting'
import Player from '../player/Player'

function World() {
  return (
    <>
      <color attach="background" args={['#87CEEB']} />

      <Lighting />

      <Ground />

      <Player />

      <OrbitControls
        makeDefault
        enableDamping
        minDistance={3}
        maxDistance={60}
        maxPolarAngle={Math.PI / 2 - 0.05}
      />
    </>
  )
}

export default World