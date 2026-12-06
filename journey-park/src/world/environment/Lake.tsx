import { useMemo } from 'react'
import * as THREE from 'three'

import {
  RigidBody,
  CuboidCollider,
} from '@react-three/rapier'

import {
  MAP_SCALE,
  mapToWorld,
} from '../../config/parkLayout'

import {
  LAKE_SHAPE,
  ISLAND_SHAPE,
  BRIDGES,
  BRIDGE_WIDTH,
} from '../../config/lakeLayout'

import type {
  ShapeCommand,
} from '../../config/lakeLayout'

// Convert SVG coordinates into shape coordinates
function toShapePoint(
  x: number,
  y: number
): THREE.Vector2 {
  const [worldX, , worldZ] = mapToWorld(x, y)

  return new THREE.Vector2(worldX, -worldZ)
}

// Generate a curved shape
function createShape(
  commands: ShapeCommand[]
): THREE.Shape {
  const shape = new THREE.Shape()

  for (const command of commands) {
    switch (command[0]) {
      case 'M': {
        const point = toShapePoint(
          command[1],
          command[2]
        )

        shape.moveTo(point.x, point.y)
        break
      }

      case 'Q': {
        const control = toShapePoint(
          command[1],
          command[2]
        )

        const end = toShapePoint(
          command[3],
          command[4]
        )

        shape.quadraticCurveTo(
          control.x,
          control.y,
          end.x,
          end.y
        )

        break
      }

      case 'Z':
        shape.closePath()
        break
    }
  }

  return shape
}

// Check whether a point is close to a bridge
function isNearBridge(
  point: THREE.Vector3
): boolean {
  return BRIDGES.some((bridge) => {
    const start = new THREE.Vector3(
      ...mapToWorld(...bridge.start)
    )

    const end = new THREE.Vector3(
      ...mapToWorld(...bridge.end)
    )

    const line = new THREE.Line3(start, end)

    const closest = line.closestPointToPoint(
      point,
      true,
      new THREE.Vector3()
    )

    return (
      closest.distanceTo(point) <
      (BRIDGE_WIDTH * MAP_SCALE) / 2 + 0.15
    )
  })
}

// Calculate shoreline collision barriers
function createBoundary(shape: THREE.Shape) {
  const points = shape.getPoints(12)

  const segments: {
    position: [number, number, number]
    rotation: number
    length: number
  }[] = []

  for (let i = 0; i < points.length; i++) {
    const current = points[i]

    const next =
      points[(i + 1) % points.length]

    const start = new THREE.Vector3(
      current.x,
      0,
      -current.y
    )

    const end = new THREE.Vector3(
      next.x,
      0,
      -next.y
    )

    const length = start.distanceTo(end)

    if (length < 0.01) continue

    const center = start
      .clone()
      .add(end)
      .multiplyScalar(0.5)

    // Keep bridge entrances open
    if (isNearBridge(center)) continue

    const rotation = Math.atan2(
      end.x - start.x,
      end.z - start.z
    )

    segments.push({
      position: [center.x, 0, center.z],
      rotation,
      length,
    })
  }

  return segments
}

function Lake() {
  const {
    lakeGeometry,
    islandGeometry,
    boundaries,
  } = useMemo(() => {
    const lakeShape = createShape(LAKE_SHAPE)

    const islandShape =
      createShape(ISLAND_SHAPE)

    return {
      lakeGeometry: new THREE.ShapeGeometry(
        lakeShape,
        32
      ),

      islandGeometry: new THREE.ShapeGeometry(
        islandShape,
        32
      ),

      boundaries: [
        ...createBoundary(lakeShape),
        ...createBoundary(islandShape),
      ],
    }
  }, [])

  return (
    <group>
      {/* Water surface */}
      <mesh
        geometry={lakeGeometry}
        position={[0, 0.025, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#3288a5"
          metalness={0.25}
          roughness={0.2}
          envMapIntensity={0.7}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Central island */}
      <mesh
        geometry={islandGeometry}
        position={[0, 0.065, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#92b575"
          roughness={1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Shoreline and collision barriers */}
      <RigidBody type="fixed" colliders={false}>
        {boundaries.map((segment, index) => (
          <group
            key={index}
            position={segment.position}
            rotation={[0, segment.rotation, 0]}
          >
            <CuboidCollider
              args={[
                0.12,
                0.8,
                segment.length / 2 + 0.04,
              ]}
              position={[0, 0.8, 0]}
            />

            {/* Visible shoreline edging */}
            <mesh
              position={[0, 0.07, 0]}
              receiveShadow
            >
              <boxGeometry
                args={[
                  0.24,
                  0.14,
                  segment.length + 0.05,
                ]}
              />

              <meshStandardMaterial
                color="#dce0b7"
                roughness={0.95}
              />
            </mesh>
          </group>
        ))}
      </RigidBody>
    </group>
  )
}

export default Lake