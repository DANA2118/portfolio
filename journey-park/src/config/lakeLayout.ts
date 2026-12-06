import type { MapPoint } from './roadLayout'

export type ShapeCommand =
  | ['M', number, number]
  | ['Q', number, number, number, number]
  | ['Z']

export const LAKE_SHAPE: ShapeCommand[] = [
  ['M', 158, 178],
  ['Q', 194, 153, 227, 178],
  ['Q', 250, 202, 234, 228],
  ['Q', 218, 248, 229, 269],
  ['Q', 219, 297, 182, 290],
  ['Q', 138, 288, 119, 263],
  ['Q', 101, 241, 126, 218],
  ['Q', 148, 204, 158, 178],
  ['Z'],
]

export const ISLAND_SHAPE: ShapeCommand[] = [
  ['M', 156, 224],
  ['Q', 164, 209, 190, 211],
  ['Q', 207, 216, 208, 235],
  ['Q', 202, 250, 175, 251],
  ['Q', 151, 243, 156, 224],
  ['Z'],
]

export interface BridgeConfig {
  id: string
  start: MapPoint
  end: MapPoint
  gate: MapPoint
}

export const BRIDGE_WIDTH = 9

export const BRIDGES: BridgeConfig[] = [
  {
    id: 'west-bridge',
    start: [108, 242],
    end: [158, 233],
    gate: [112, 241.3],
  },
  {
    id: 'east-bridge',
    start: [207, 232],
    end: [250, 242],
    gate: [228.2, 236.9],
  },
]

export const MONUMENT_POSITION: MapPoint = [
  181.5, 227,
]