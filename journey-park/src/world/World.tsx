import Ground from './Ground'
import Lighting from './Lighting'
import Player from '../player/Player'

function World() {
  return (
    <>
      <color attach="background" args={['#87CEEB']} />

      <Lighting />

      <Ground />

      <Player />
    </>
  )
}

export default World