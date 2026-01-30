import { useState } from 'react'
import DancingCat from './components/DancingCat'
import './App.css'
import './styles/responsive.css'

function App() {
  return (
    <div className="app">
      <h1 className="title">Dancing Cat</h1>
      <DancingCat />
    </div>
  )
}

export default App
