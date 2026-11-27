import Ground from './Ground'
import Lighting from './Lighting'
import Player from '../player/Player'
import Vehicle from '../vehicles/Vehicle'

function World() {
  return (
    <>
      <color
        attach="background"
        args={['#87CEEB']}
      />

      <Lighting />

      <Ground />

      <Player />

      <Vehicle
        position={[6, 0, 6]}
        color="#2563eb"
      />
    </>
  )
}

export default World