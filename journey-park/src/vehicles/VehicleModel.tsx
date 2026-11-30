import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'

import * as THREE from 'three'

const MODEL_PATH =
  '/models/vehicles/corvette__low_poly.glb'

const TARGET_LENGTH = 4.4

function VehicleModel() {
  const { scene } = useGLTF(MODEL_PATH)

  const preparedModel = useMemo(() => {
    const model = scene.clone(true)

    model.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true
        object.receiveShadow = true
      }
    })

    model.updateMatrixWorld(true)

    // Calculate the original dimensions
    const bounds = new THREE.Box3()
      .setFromObject(model, true)

    const size = bounds.getSize(
      new THREE.Vector3()
    )

    const center = bounds.getCenter(
      new THREE.Vector3()
    )

    // Centre the model and align with the ground
    const centeredModel = new THREE.Group()

    centeredModel.add(model)

    centeredModel.position.set(
      -center.x,
      -bounds.min.y,
      -center.z
    )

    // Scale proportionally
    const scale = TARGET_LENGTH / size.z

    const vehicleGroup = new THREE.Group()

    vehicleGroup.add(centeredModel)

    vehicleGroup.scale.setScalar(scale)

    return vehicleGroup
  }, [scene])

  return <primitive object={preparedModel} />
}

useGLTF.preload(MODEL_PATH)

export default VehicleModel