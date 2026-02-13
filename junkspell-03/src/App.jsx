
import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [currentText, setCurrentText] = useState("")
  const [bubbleWords, setBubbleWords] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbleWords(prev =>
        prev
          .map(bubble => {
            const nextPhase = bubble.phase + bubble.phaseSpeed
            return {
              ...bubble,
              y: bubble.y + 1,
              phase: nextPhase,
              x: bubble.baseX + Math.sin(nextPhase) * bubble.amp
            }
          })
          .filter(bubble => bubble.y < window.innerHeight)
      )
    }, 16)
  
    return () => clearInterval(interval)
  }, [])
  
  return (
    
    <div className="app">
      
      <div className="inputDock">
        <input 
        
        className="wordInput" 
        value={currentText} 
        onChange={(e) => setCurrentText(e.target.value)} 
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && currentText.trim() !== "") {
            e.preventDefault()
            setBubbleWords(prev => [
              ...prev,
              {
                id: Date.now(),
                text: currentText,
                baseX: Math.random() * 100,
                x: 0,
                y: 0,
                phase: Math.random() * Math.PI * 2,
                phaseSpeed: 0.02,
                amp: 2
              }
            ])
            setCurrentText("")
          }
        }} />
      </div>
      
      
      

    <div className="bubbleContainer">
      {bubbleWords.map((bubble) => (
        <div 
        key={bubble.id} 
        className="bubble" 
        style={{ 
          left: `${bubble.x}%`,
          bottom: `100px`,
          transform: `translateY(-${bubble.y}px)` }}>
          {bubble.text}
        </div>
      ))}
    </div>

    </div>
  )
}



