import { useNavigate } from 'react-router-dom'

export default function MenuScene() {
  const navigate = useNavigate()

  return (
    <div style={{ padding: 32 }}>
      <h1>ROT</h1>
      <p>Main menu</p>
      <button onClick={() => navigate('/mission/1')}>Start Mission 1</button>
    </div>
  )
}
