import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Govern from './pages/Govern'
import Identify from './pages/Identify'
import Protect from './pages/Protect'
import Detect from './pages/Detect'
import Respond from './pages/Respond'
import Recover from './pages/Recover'
import Overall from './pages/Overall'
import './styles/App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/govern" element={<Govern />} />
          <Route path="/identify" element={<Identify />} />
          <Route path="/protect" element={<Protect />} />
          <Route path="/detect" element={<Detect />} />
          <Route path="/respond" element={<Respond />} />
          <Route path="/recover" element={<Recover />} />
          <Route path="/overall" element={<Overall />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
