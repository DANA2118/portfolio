import { useMemo } from 'react'

import { Text, useGLTF } from '@react-three/drei'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import * as THREE from 'three'

import {
  mapToWorld,
} from '../../config/parkLayout'

import {
  MONUMENT_POSITION,
} from '../../config/lakeLayout'

const MODEL_PATH =
  '/models/environment/a_helping_hand.glb'

const SCULPTURE_HEIGHT = 2.2
const SCULPTURE_MAX_WIDTH = 2.4
const SCULPTURE_MAX_DEPTH = 1.4
const PEDESTAL_TOP = 1.8
const SCULPTURE_ROTATION = 90

function Monument() {
  const { scene } = useGLTF(MODEL_PATH)

  // Prepare the helping hand sculpture
  const sculpture = useMemo(() => {
    const model = scene.clone(true)

    model.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true
        object.receiveShadow = true
      }
    })

    // Adjust model orientation
    const orientedModel = new THREE.Group()

    orientedModel.add(model)

    orientedModel.rotation.y =
      SCULPTURE_ROTATION

    orientedModel.updateMatrixWorld(true)

    // Calculate the model dimensions
    const bounds = new THREE.Box3()
      .setFromObject(orientedModel, true)

    const size = bounds.getSize(
      new THREE.Vector3()
    )

    const center = bounds.getCenter(
      new THREE.Vector3()
    )

    // Scale while keeping original proportions
    const scale = Math.min(
      SCULPTURE_HEIGHT / size.y,
      SCULPTURE_MAX_WIDTH / size.x,
      SCULPTURE_MAX_DEPTH / size.z
    )

    // Centre the sculpture horizontally
    // and align its bottom with the pedestal
    const centeredModel = new THREE.Group()

    centeredModel.add(orientedModel)

    centeredModel.position.set(
      -center.x,
      -bounds.min.y,
      -center.z
    )

    const sculptureGroup = new THREE.Group()

    sculptureGroup.add(centeredModel)

    sculptureGroup.scale.setScalar(scale)

    return sculptureGroup
  }, [scene])

  return (
    <RigidBody
      type="fixed"
      colliders={false}
      position={mapToWorld(
        ...MONUMENT_POSITION
      )}
    >
      {/* Monument collision box */}
      <CuboidCollider
        args={[1.5, 0.9, 0.8]}
        position={[0, 0.9, 0]}
      />

      {/* Stone foundation */}
      <mesh
        position={[0, 0.2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[3, 0.4, 1.6]} />

        <meshStandardMaterial
          color="#777c76"
          roughness={0.95}
        />
      </mesh>

      {/* Main stone pedestal */}
      <mesh
        position={[0, 1.05, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.6, 1.3, 1.4]} />

        <meshStandardMaterial
          color="#969b92"
          roughness={0.85}
        />
      </mesh>

      {/* Top stone slab */}
      <mesh
        position={[0, 1.75, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2.8, 0.1, 1.6]} />

        <meshStandardMaterial
          color="#777c76"
          roughness={0.9}
        />
      </mesh>

      {/* Helping hand sculpture */}
      <group position={[0, PEDESTAL_TOP, 0]}>
        <primitive object={sculpture} />
      </group>

      {/* Dark inscription plate */}
      <mesh position={[0, 1.05, -0.72]}>
        <boxGeometry args={[2.35, 1.1, 0.04]} />

        <meshStandardMaterial
          color="#303a34"
          roughness={0.7}
        />
      </mesh>

      {/* Personal motto */}
      <Text
        position={[0, 1.2, -0.75]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.22}
        maxWidth={2.15}
        lineHeight={1.4}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#f4ead7"
      >
        {'"We rise by\nlifting others."'}
      </Text>

      {/* Author name */}
      <Text
        position={[-0.5, 0.7, -0.75]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.10}
        maxWidth={2.15}
        textAlign="center"
        anchorX="center"
        anchorY="middle"
        color="#f4ead7"
      >
        {'- Robert Ingersoll'}
      </Text>
    </RigidBody>
  )
}

useGLTF.preload(MODEL_PATH)

export default Monument