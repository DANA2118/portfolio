import { useEffect } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import * as THREE from 'three'

import type { PlayerAnimation } from '../types/player'

interface PlayerModelProps {
  animation: PlayerAnimation
}

const MODEL_PATH = '/models/characters/traveller.glb'

function PlayerModel({ animation }: PlayerModelProps) {
  const { scene, animations } = useGLTF(MODEL_PATH)

  const { actions } = useAnimations(animations, scene)

  useEffect(() => {
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true
        object.receiveShadow = true
      }
    })
  }, [scene])

  useEffect(() => {
    const action = actions[animation]

    if (!action) return

    action
      .reset()
      .fadeIn(0.2)
      .play()

    return () => {
      action.fadeOut(0.2)
    }
  }, [animation, actions])

  return (
    <group scale={0.01}>
      <primitive object={scene} />
    </group>
  )
}

useGLTF.preload(MODEL_PATH)

export default PlayerModel