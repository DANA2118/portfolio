import { Canvas } from '@react-three/fiber'

import World from './world/World'
import './App.css'
import GameHUD from './components/GameHUD'

function App() {
  return (
    <main className="app">

      <div className="portfolio-title">
        <h1>The Journey Park</h1>
        <p>We rise by lifting others.</p>
      </div>

      <Canvas
        shadows
        camera={{
          position: [0, 5, -8],
          fov: 50,
          near: 0.1,
          far: 500,
        }}
        dpr={[1, 1.5]}
      >
        <World />
      </Canvas>
      <GameHUD />

    </main>
  )
}

export default App