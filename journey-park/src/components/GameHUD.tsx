import { useGameStore } from '../store/gameStore'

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
            <h3>Vehicle Mode</h3>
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
        <div className="interaction-prompt">
          <kbd>E</kbd>
          <span>Exit vehicle</span>
        </div>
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