import { useParams, useNavigate } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

export default function GameScene() {
  const { id } = useParams()
  const navigate = useNavigate()

  return (
    <div style={{ position: 'relative', flex: 1 }}>
      <div style={{ position: 'absolute', zIndex: 1, padding: 16 }}>
        <span>Mission {id}</span>{' '}
        <button onClick={() => navigate('/results')}>Finish</button>
      </div>
      <Canvas camera={{ position: [4, 4, 4] }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} />
        <mesh>
          <boxGeometry />
          <meshStandardMaterial color="orange" />
        </mesh>
        <OrbitControls />
      </Canvas>
    </div>
  )
}
