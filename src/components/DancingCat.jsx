import { useState } from 'react'
import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'
import './DancingCat.css'

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true)

  const toggleDance = () => {
    setIsDancing(!isDancing)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      toggleDance()
    }
  }

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isDancing ? 'dancing' : ''}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <button
        className="control-button"
        onClick={toggleDance}
        onKeyPress={handleKeyPress}
        aria-label={isDancing ? 'Stop dancing' : 'Start dancing'}
      >
        {isDancing ? '⏸ Pause' : '▶ Dance'}
      </button>
    </div>
  )
}

export default DancingCat
