import { Routes, Route, Navigate } from 'react-router-dom'
import DeviceView from './pages/DeviceView'

function App() {
  return (
    <Routes>
      <Route path="/device/:code" element={<DeviceView />} />
      <Route path="*" element={<Navigate to="/device/unknown" replace />} />
    </Routes>
  )
}

export default App
