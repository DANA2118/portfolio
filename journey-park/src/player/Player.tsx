import { useRef } from 'react'
import * as THREE from 'three'

import PlayerModel from './PlayerModel'
import PlayerController from './PlayerController'
import ThirdPersonCamera from '../camera/ThirdPersonCamera'

function Player() {
  const playerRef = useRef<THREE.Group>(null)

  return (
    <>
      <group
        ref={playerRef}
        position={[0, 0, 0]}
      >
        <PlayerModel />
      </group>

      <PlayerController playerRef={playerRef} />

      <ThirdPersonCamera targetRef={playerRef} />
    </>
  )
}

export default Player