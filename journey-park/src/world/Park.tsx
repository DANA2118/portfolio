import RoadNetwork from './roads/RoadNetwork'

import ParkingArea from './ParkingArea'

import Buildings from './buildings/Buildings'

function Park() {
  return (
    <group>
      <RoadNetwork />

      <ParkingArea />

      <Buildings />
    </group>
  )
}

export default Park