import { useGameStore } from '../store/gameStore'
import Speedometer from './Speedometer'

function GameHUD() {
  const mode = useGameStore(
    (state) => state.mode
  )

  const nearVehicle = useGameStore(
    (state) => state.nearVehicle
  )

  const interactionMessage = useGameStore(
    (state) => state.interactionMessage
  )

  const vehicleSpeed = useGameStore(
    (state) => state.vehicleSpeed
  )

  return (
    <>
      <div className="game-controls">
        {mode === 'ON_FOOT' ? (
          <>
            <h3>Walking Mode</h3>

            <p>WASD — Move</p>
            <p>Shift — Run</p>
            <p>Mouse — Rotate camera</p>
          </>
        ) : (
          <>
            <h3>Driving Mode</h3>

            <p>W — Accelerate</p>
            <p>S — Brake / Reverse</p>
            <p>A / D — Steer</p>
            <p>Space — Brake</p>
            <p>E — Exit vehicle</p>
            <p>Mouse — Rotate camera</p>
          </>
        )}
      </div>

      {mode === 'ON_FOOT' && nearVehicle && (
        <div className="interaction-prompt">
          <kbd>E</kbd>
          <span>Enter vehicle</span>
        </div>
      )}

      {mode === 'DRIVING' && (
        <>
          <Speedometer />

          {vehicleSpeed === 0 ? (
            <div className="interaction-prompt">
              <kbd>E</kbd>
              <span>Exit vehicle</span>
            </div>
          ) : (
            <div className="interaction-prompt">
              <kbd>Space</kbd>
              <span>Brake before exiting</span>
            </div>
          )}
        </>
      )}

      {interactionMessage && (
        <div className="interaction-message">
          {interactionMessage}
        </div>
      )}
    </>
  )
}

export default GameHUD