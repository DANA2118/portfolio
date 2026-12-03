import * as THREE from 'three'

import {
  ROADS,
  JUNCTIONS,
  ROUNDABOUT,
} from '../config/roadLayout'

import type {
  RoadCommand,
} from '../config/roadLayout'

const MAP_WIDTH = 400
const MAP_HEIGHT = 460

const RESOLUTION = 6

const ASPHALT_COLOR = '#525a61'
const SHOULDER_COLOR = '#dcd7bb'
const MARKING_COLOR = '#efe3b6'
const ISLAND_COLOR = '#b0ca94'

// Convert road commands into a drawable path
function createPath(
  commands: RoadCommand[]
): Path2D {
  const path = new Path2D()

  for (const command of commands) {
    switch (command[0]) {
      case 'M':
        path.moveTo(
          command[1],
          command[2]
        )
        break

      case 'L':
        path.lineTo(
          command[1],
          command[2]
        )
        break

      case 'Q':
        path.quadraticCurveTo(
          command[1],
          command[2],
          command[3],
          command[4]
        )
        break
    }
  }

  return path
}

// Draw a filled circle
function drawCircle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string
) {
  ctx.fillStyle = color

  ctx.beginPath()

  ctx.arc(
    x,
    y,
    radius,
    0,
    Math.PI * 2
  )

  ctx.fill()
}

// Generate the complete road texture
export function createRoadTexture() {
  const canvas = document.createElement('canvas')

  canvas.width = MAP_WIDTH * RESOLUTION
  canvas.height = MAP_HEIGHT * RESOLUTION

  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Unable to create road texture')
  }

  ctx.scale(RESOLUTION, RESOLUTION)

  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'

  const roads = ROADS.map((road) => ({
    ...road,
    path: createPath(road.commands),
  }))

  // 1. Draw all road shoulders
  ctx.strokeStyle = SHOULDER_COLOR

  for (const road of roads) {
    ctx.lineWidth = road.shoulderWidth
    ctx.stroke(road.path)
  }

  // 2. Draw roundabout shoulder
  drawCircle(
    ctx,
    ROUNDABOUT.x,
    ROUNDABOUT.y,
    ROUNDABOUT.shoulderRadius,
    SHOULDER_COLOR
  )

  // 3. Draw all asphalt roads
  ctx.strokeStyle = ASPHALT_COLOR

  for (const road of roads) {
    ctx.lineWidth = road.width
    ctx.stroke(road.path)
  }

  // 4. Draw roundabout asphalt
  drawCircle(
    ctx,
    ROUNDABOUT.x,
    ROUNDABOUT.y,
    ROUNDABOUT.roadRadius,
    ASPHALT_COLOR
  )

  // 5. Create road marking layer
  const markingCanvas =
    document.createElement('canvas')

  markingCanvas.width = canvas.width
  markingCanvas.height = canvas.height

  const markingCtx =
    markingCanvas.getContext('2d')

  if (!markingCtx) {
    throw new Error('Unable to create road markings')
  }

  markingCtx.scale(
    RESOLUTION,
    RESOLUTION
  )

  markingCtx.strokeStyle = MARKING_COLOR
  markingCtx.lineWidth = 0.6
  markingCtx.lineJoin = 'round'
  markingCtx.lineCap = 'butt'

  markingCtx.setLineDash([6, 7])

  for (const road of roads) {
    if (road.showMarkings) {
      markingCtx.stroke(road.path)
    }
  }

  // 6. Remove markings inside junctions
  markingCtx.globalCompositeOperation =
    'destination-out'

  for (const [x, y] of JUNCTIONS) {
    markingCtx.beginPath()

    markingCtx.arc(
      x,
      y,
      15,
      0,
      Math.PI * 2
    )

    markingCtx.fill()
  }

  // Remove markings inside the roundabout
  markingCtx.beginPath()

  markingCtx.arc(
    ROUNDABOUT.x,
    ROUNDABOUT.y,
    ROUNDABOUT.roadRadius + 2,
    0,
    Math.PI * 2
  )

  markingCtx.fill()

  // 7. Combine asphalt and markings
  ctx.drawImage(
    markingCanvas,
    0,
    0,
    MAP_WIDTH,
    MAP_HEIGHT
  )

  // 8. Draw roundabout island border
  drawCircle(
    ctx,
    ROUNDABOUT.x,
    ROUNDABOUT.y,
    ROUNDABOUT.islandRadius + 1.5,
    SHOULDER_COLOR
  )

  // 9. Draw roundabout central island
  drawCircle(
    ctx,
    ROUNDABOUT.x,
    ROUNDABOUT.y,
    ROUNDABOUT.islandRadius,
    ISLAND_COLOR
  )

  // 10. Match Three.js world orientation
  const output = document.createElement('canvas')

  output.width = canvas.width
  output.height = canvas.height

  const outputCtx = output.getContext('2d')

  if (!outputCtx) {
    throw new Error('Unable to create final texture')
  }

  outputCtx.translate(
    output.width,
    output.height
  )

  outputCtx.rotate(Math.PI)

  outputCtx.drawImage(canvas, 0, 0)

  // 11. Convert canvas into a Three.js texture
  const texture = new THREE.CanvasTexture(output)

  texture.colorSpace = THREE.SRGBColorSpace

  texture.anisotropy = 8

  return texture
}