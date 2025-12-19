import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import Car from "./Car";
import { OrbitControls } from "@react-three/drei";
import Track from "./Track";
import { Physics } from "@react-three/rapier";

export default function App() {
    const [startPoint, setStartPoint] = useState(null)

   return (
    <Canvas shadows style={{ width: '100vw', height: '100vh' }}
            camera={{ position: [0, 5, 12], fov: 50 }}>
      
      <color attach="background" args={['#87ceeb']} />
      <ambientLight intensity={0.3} />
      <directionalLight castShadow position={[10,20,10]} intensity={1.5} />

      <Suspense fallback={null}>
        <Physics gravity={[0,-9.81, 0]}>
          <Track onStartPointFound={setStartPoint} />
          <Car startPoint={startPoint} />
        </Physics>
      </Suspense>

      <OrbitControls makeDefault />
    </Canvas>
  )
}