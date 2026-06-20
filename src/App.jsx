import { Routes, Route } from 'react-router-dom'
import MenuScene from './scenes/MenuScene.jsx'
import GameScene from './scenes/GameScene.jsx'
import ResultScene from './scenes/ResultScene.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MenuScene />} />
      <Route path="/mission/:id" element={<GameScene />} />
      <Route path="/results" element={<ResultScene />} />
    </Routes>
  )
}
