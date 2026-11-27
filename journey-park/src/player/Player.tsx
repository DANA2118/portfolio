import {
  Suspense,
  useRef,
  useState,
} from 'react'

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
import ThirdPersonCamera from '../camera/ThirdPersonCamera'

import type { PlayerAnimation } from '../types/player'

function Player() {
  const playerRef = useRef<THREE.Group>(null)

  const bodyRef =
    useRef<RapierRigidBody>(null)

  const colliderRef =
    useRef<RapierCollider>(null)

  const [animation, setAnimation] =
    useState<PlayerAnimation>('Idle')

  return (
    <>
      <RigidBody
        ref={bodyRef}
        type="kinematicPosition"
        colliders={false}
        position={[0, 0, 0]}
      >
        <CapsuleCollider
          ref={colliderRef}
          args={[0.6, 0.3]}
          position={[0, 0.9, 0]}
        />

        <group ref={playerRef}>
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

      <ThirdPersonCamera
        targetRef={playerRef}
      />
    </>
  )
}

export default Player