import { Suspense } from 'react'
import { Physics } from '@react-three/rapier'

import Ground from './Ground'
import Lighting from './Lighting'
import Player from '../player/Player'
import Vehicle from '../vehicles/Vehicle'
import WorldColliders from '../physics/WorldColliders'

function World() {
  return (
    <>
      <color
        attach="background"
        args={['#87CEEB']}
      />

      <Lighting />

      <Ground />

      <Suspense fallback={null}>
        <Physics
          gravity={[0, -9.81, 0]}
          timeStep="vary"
          updatePriority={-2.5}
        >
          <WorldColliders />

          <Player />

          <Vehicle
            position={[6, 0, 6]}
            color="#2563eb"
          />

        </Physics>
      </Suspense>

    </>
  )
}

export default World