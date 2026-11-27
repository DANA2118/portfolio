import { useRef } from 'react'
import * as THREE from 'three'

import VehicleModel from './VehicleModel'

interface VehicleProps {
  position?: [number, number, number]
  color?: string
}

function Vehicle({
  position = [6, 0, 6],
  color = '#2563eb',
}: VehicleProps) {
  const vehicleRef = useRef<THREE.Group>(null)

  return (
    <group
      ref={vehicleRef}
      position={position}
    >
      <VehicleModel color={color} />
    </group>
  )
}

export default Vehicle