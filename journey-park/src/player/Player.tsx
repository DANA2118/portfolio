import { Suspense, useRef, useState } from 'react'
import * as THREE from 'three'

import PlayerModel from './PlayerModel'
import PlayerController from './PlayerController'
import ThirdPersonCamera from '../camera/ThirdPersonCamera'

import type { PlayerAnimation } from '../types/player'

function Player() {
  const playerRef = useRef<THREE.Group>(null)

  const [animation, setAnimation] =
    useState<PlayerAnimation>('Idle')

  return (
    <>
      <group
        ref={playerRef}
        position={[0, 0, 0]}
      >
        <Suspense fallback={null}>
          <PlayerModel animation={animation} />
        </Suspense>
      </group>

      <PlayerController
        playerRef={playerRef}
        onAnimationChange={setAnimation}
      />

      <ThirdPersonCamera
        targetRef={playerRef}
      />
    </>
  )
}

export default Player