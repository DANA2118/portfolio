import RoadNetwork from './roads/RoadNetwork'
import ParkingArea from './ParkingArea'
import Buildings from './buildings/Buildings'

import Lake from './environment/Lake'
import Bridge from './environment/Bridge'
import Monument from './environment/Monument'

import {
  BRIDGES,
} from '../config/lakeLayout'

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
    </group>
  )
}

export default Park