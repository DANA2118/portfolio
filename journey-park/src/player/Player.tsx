import {
  Suspense,
  useRef,
  useState,
} from 'react'

import type { RefObject } from 'react'
import { PARK_LAYOUT } from '../config/parkLayout'

import {
  RigidBody,
  CapsuleCollider,
} from '@react-three/rapier'

import type {
  RapierRigidBody,
  RapierCollider,
} from '@react-three/rapier'

import * as THREE from 'three'

import PlayerModel from './PlayerModel'
import PlayerController from './PlayerController'

import type { PlayerAnimation } from '../types/player'
import { useGameStore } from '../store/gameStore'

interface PlayerProps {
  bodyRef: RefObject<RapierRigidBody | null>
  playerRef: RefObject<THREE.Group | null>
}

function Player({
  bodyRef,
  playerRef,
}: PlayerProps) {
  const colliderRef =
    useRef<RapierCollider>(null)

  const mode = useGameStore((state) => state.mode)

  const [animation, setAnimation] =
    useState<PlayerAnimation>('Idle')

  return (
    <>
      <RigidBody
        ref={bodyRef}
        type="kinematicPosition"
        colliders={false}
        position={PARK_LAYOUT.playerSpawn}
      >
        <CapsuleCollider
          ref={colliderRef}
          args={[0.6, 0.3]}
          position={[0, 0.9, 0]}
        />

        <group
          ref={playerRef}
          visible={mode === 'ON_FOOT'}
        >
          <Suspense fallback={null}>
            <PlayerModel animation={animation} />
          </Suspense>
        </group>
      </RigidBody>

      <PlayerController
        playerRef={playerRef}
        bodyRef={bodyRef}
        colliderRef={colliderRef}
        onAnimationChange={setAnimation}
      />
    </>
  )
}

export default Player