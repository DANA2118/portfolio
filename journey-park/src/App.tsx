import { Canvas } from '@react-three/fiber'

import World from './world/World'
import './App.css'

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
          position: [10, 8, 10],
          fov: 50,
          near: 0.1,
          far: 500,
        }}
        dpr={[1, 1.5]}
      >
        <World />
      </Canvas>

    </main>
  )
}

export default App