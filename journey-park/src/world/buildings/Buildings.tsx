import { BUILDINGS } from '../../config/parkLayout'

import Building from './Building'

function Buildings() {
  return (
    <group>
      {BUILDINGS.map((building) => (
        <Building
          key={building.id}
          name={building.name}
          position={building.position}
          color={building.color}
        />
      ))}
    </group>
  )
}

export default Buildings