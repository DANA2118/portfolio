import {
  useMemo,
  useEffect,
} from 'react'

import {
  MAP_SCALE,
} from '../../config/parkLayout'

import {
  createRoadTexture,
} from '../../utils/roadTexture'

function RoadNetwork() {
  const texture = useMemo(
    () => createRoadTexture(),
    []
  )

  useEffect(() => {
    return () => {
      texture.dispose()
    }
  }, [texture])

  return (
    <mesh
      position={[0, 0.04, -30 * MAP_SCALE]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry
        args={[
          400 * MAP_SCALE,
          520 * MAP_SCALE,
        ]}
      />

      <meshStandardMaterial
        map={texture}
        alphaTest={0.2}
        roughness={0.95}
      />
    </mesh>
  )
}

export default RoadNetwork