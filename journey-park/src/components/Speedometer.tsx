import { useGameStore } from '../store/gameStore'

function Speedometer() {
  const speed = useGameStore(
    (state) => state.vehicleSpeed
  )

  const gear = useGameStore(
    (state) => state.vehicleGear
  )

  const progress = Math.min(speed / 36, 1)

  return (
    <div className="speedometer">
      <div className="speedometer-gauge">
        <svg viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#374151"
            strokeWidth="7"
            strokeDasharray="235.62 314.16"
            transform="rotate(135 60 60)"
            strokeLinecap="round"
          />

          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#34d399"
            strokeWidth="7"
            strokeDasharray={
              `${235.62 * progress} 314.16`
            }
            transform="rotate(135 60 60)"
            strokeLinecap="round"
            className="speedometer-progress"
          />
        </svg>

        <div className="speedometer-value">
          <strong>{speed}</strong>
          <span>km/h</span>
        </div>
      </div>

      <div className="vehicle-gear">
        {gear}
      </div>
    </div>
  )
}

export default Speedometer