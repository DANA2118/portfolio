export type MapPoint = [number, number]

export type RoadCommand =
  | ['M', number, number]
  | ['L', number, number]
  | ['Q', number, number, number, number]

export interface RoadConfig {
  id: string
  width: number
  shoulderWidth: number
  showMarkings: boolean
  commands: RoadCommand[]
}

export const ROUNDABOUT = {
  x: 205,
  y: 383,
  shoulderRadius: 27,
  roadRadius: 24,
  islandRadius: 9,
}

export const ROADS: RoadConfig[] = [
  {
    id: 'main-road',
    width: 23,
    shoulderWidth: 29,
    showMarkings: true,

    commands: [
      ['M', 191, 495],
      ['L', 191, 397],
      ['Q', 191, 373, 156, 357],
      ['L', 106, 337],
      ['Q', 56, 317, 66, 275],
      ['Q', 73, 245, 64, 219],
      ['L', 54, 175],
      ['Q', 42, 136, 81, 116],
      ['Q', 108, 102, 120, 73],
      ['Q', 134, 44, 178, 49],
      ['L', 240, 58],
      ['Q', 282, 54, 300, 88],
      ['L', 332, 126],
      ['Q', 359, 156, 337, 192],
      ['Q', 320, 216, 334, 250],
      ['L', 350, 284],
      ['Q', 367, 320, 329, 342],
      ['L', 269, 367],
      ['Q', 231, 380, 219, 398],
      ['L', 219, 495],
    ],
  },

  {
    id: 'east-connector',
    width: 17,
    shoulderWidth: 23,
    showMarkings: true,

    commands: [
      ['M', 205, 363],
      ['Q', 201, 340, 228, 310],
      ['Q', 256, 280, 252, 251],
      ['Q', 249, 216, 285, 195],
      ['L', 337, 177],
    ],
  },

  {
    id: 'west-connector',
    width: 17,
    shoulderWidth: 23,
    showMarkings: true,

    commands: [
      ['M', 63, 240],
      ['Q', 99, 216, 124, 183],
      ['L', 156, 149],
      ['Q', 171, 125, 163, 94],
      ['L', 156, 52],
    ],
  },

  {
    id: 'parking-access',
    width: 16,
    shoulderWidth: 20,
    showMarkings: false,

    commands: [
      ['M', 150, 378],
      ['L', 170, 378],
      ['Q', 180, 378, 188, 383],
    ],
  },
]

export const JUNCTIONS: MapPoint[] = [
  [337, 177],
  [63, 240],
  [156, 52],
  [188, 383],
]