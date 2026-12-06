import RoadNetwork from './roads/RoadNetwork'
import ParkingArea from './ParkingArea'
import Buildings from './buildings/Buildings'

import Lake from './environment/Lake'
import Bridge from './environment/Bridge'
import Monument from './environment/Monument'

import Entrance from './environment/Entrance'
import DirectionSign from './environment/DirectionSign'

import { BRIDGES } from '../config/lakeLayout'

import { mapToWorld } from '../config/parkLayout'

import {
  ENTRANCE_LAYOUT,
} from '../config/entranceLayout'

function Park() {
  return (
    <group>
      <RoadNetwork />

      <ParkingArea />

      <Buildings />

      <Lake />

      {BRIDGES.map((bridge) => (
        <Bridge
          key={bridge.id}
          config={bridge}
        />
      ))}

      <Monument />

      <Entrance />

      <DirectionSign
        position={mapToWorld(
          ...ENTRANCE_LAYOUT.parkingSignPosition
        )}
        title="VEHICLE PARKING"
        subtitle="← Park and explore"
      />
    </group>
  )
}

export default Park