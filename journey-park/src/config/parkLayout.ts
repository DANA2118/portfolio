export type Position = [number, number, number]

export const MAP_SCALE = 0.34

const SVG_CENTER_X = 200
const SVG_CENTER_Y = 230

// Convert SVG coordinates into Three.js coordinates
export function mapToWorld(
  x: number,
  y: number,
  height = 0
): Position {
  return [
    (SVG_CENTER_X - x) * MAP_SCALE,
    height,
    (SVG_CENTER_Y - y) * MAP_SCALE,
  ]
}

export const PARK_LAYOUT = {
  groundSize: 160,

  playerSpawn: mapToWorld(170, 400),

  vehicleSpawn: mapToWorld(130.5, 378),

  parkingPosition: mapToWorld(136.5, 379.5),
}

export const BUILDINGS = [
  {
    id: 'about',
    name: 'About Me',
    position: mapToWorld(110, 291),
    color: '#7595ad',
  },
  {
    id: 'experience',
    name: 'Professional Experience',
    position: mapToWorld(29, 158),
    color: '#b58b68',
  },
  {
    id: 'projects',
    name: 'Projects',
    position: mapToWorld(84, 60),
    color: '#477da8',
  },
  {
    id: 'writing',
    name: 'Technical Writing',
    position: mapToWorld(228, 100),
    color: '#b99b71',
  },
  {
    id: 'education',
    name: 'Education',
    position: mapToWorld(346, 74),
    color: '#9185b0',
  },
  {
    id: 'skills',
    name: 'Skills',
    position: mapToWorld(290, 242),
    color: '#649c95',
  },
  {
    id: 'contact',
    name: 'Contact',
    position: mapToWorld(295, 392),
    color: '#b58e61',
  },
]