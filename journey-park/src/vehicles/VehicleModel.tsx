import { useMemo } from 'react'
import type { RefObject } from 'react'

import { useGLTF } from '@react-three/drei'
import type { RapierRigidBody } from '@react-three/rapier'

import * as THREE from 'three'

import { useWheelAnimation } from './useWheelAnimation'
import type { AnimatedWheel } from './useWheelAnimation'

const MODEL_PATH =
  '/models/vehicles/corvette__low_poly.glb'

const TARGET_LENGTH = 4.4

const WHEEL_NAMES = [
  'Wheel_FL',
  'Wheel_FR',
  'Wheel_BL',
  'Wheel_BR',
]

interface VehicleModelProps {
  bodyRef: RefObject<RapierRigidBody | null>
}

function VehicleModel({
  bodyRef,
}: VehicleModelProps) {
  const { scene } = useGLTF(MODEL_PATH)

  const { preparedModel, wheels } = useMemo(() => {
    const model = scene.clone(true)

    model.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true
        object.receiveShadow = true
      }
    })

    model.updateMatrixWorld(true)

    // Calculate vehicle dimensions
    const bounds = new THREE.Box3()
      .setFromObject(model, true)

    const size = bounds.getSize(
      new THREE.Vector3()
    )

    const center = bounds.getCenter(
      new THREE.Vector3()
    )

    const scale = TARGET_LENGTH / size.z

    const animatedWheels: AnimatedWheel[] = []

    // Prepare all four wheels
    for (const name of WHEEL_NAMES) {
      const wheel = model.getObjectByName(name)

      if (!wheel || !wheel.parent) {
        console.warn(`Wheel not found: ${name}`)
        continue
      }

      const parent = wheel.parent

      model.updateMatrixWorld(true)

      const wheelBounds = new THREE.Box3()
        .setFromObject(wheel, true)

      const wheelCenter = wheelBounds.getCenter(
        new THREE.Vector3()
      )

      const wheelSize = wheelBounds.getSize(
        new THREE.Vector3()
      )

      const radius = (wheelSize.y / 2) * scale

      if (radius <= 0) continue

      // Convert the wheel centre to parent coordinates
      const localCenter = parent.worldToLocal(
        wheelCenter.clone()
      )

      // Create a pivot for steering
      const steeringPivot = new THREE.Group()

      steeringPivot.name = `${name}_Steering`

      steeringPivot.position.copy(localCenter)

      parent.add(steeringPivot)

      // Create a separate pivot for wheel rotation
      const rotationPivot = new THREE.Group()

      rotationPivot.name = `${name}_Rotation`

      steeringPivot.add(rotationPivot)

      model.updateMatrixWorld(true)

      // Preserve the original wheel position
      rotationPivot.attach(wheel)

      animatedWheels.push({
        steeringPivot,
        rotationPivot,
        radius,
        isFront:
          name === 'Wheel_FL' ||
          name === 'Wheel_FR',
      })
    }

    // Preserve our previous model scaling
    const centeredModel = new THREE.Group()

    centeredModel.add(model)

    centeredModel.position.set(
      -center.x,
      -bounds.min.y,
      -center.z
    )

    const vehicleGroup = new THREE.Group()

    vehicleGroup.add(centeredModel)

    vehicleGroup.scale.setScalar(scale)

    return {
      preparedModel: vehicleGroup,
      wheels: animatedWheels,
    }
  }, [scene])

  useWheelAnimation(wheels, bodyRef)

  return <primitive object={preparedModel} />
}

useGLTF.preload(MODEL_PATH)

export default VehicleModel