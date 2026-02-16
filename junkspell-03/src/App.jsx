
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


  useEffect(() => {
    const handleKeyDown = () => {
      const input = document.querySelector(".wordInput")
      if (input) input.focus()
    }
  
    window.addEventListener("keydown", handleKeyDown)
  
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])
  
  return (
    
    <div className="app">
      
      <div className="inputDock">
        <input 
        
        className="wordInput" 
        value={currentText} 
        placeholder="Let your troubles float away on bubbles"
        onChange={(e) => setCurrentText(e.target.value)} 
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && currentText.trim() !== "") {
            e.preventDefault()
          
            const baseX = 15 + Math.random() * 70
          
            setBubbleWords(prev => [
              ...prev,
              {
                id: Date.now(),
                text: currentText,
                baseX,
                x: baseX,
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
        onClick={() => {
          // Start fade out
          setBubbleWords(prev =>
            prev.map(b =>
              b.id === bubble.id ? { ...b, isFading: true } : b
            )
          )
        
          setTimeout(() => {
            setBubbleWords(prev => prev.filter(b => b.id !== bubble.id))
          }, 300)
        }}
        style={{ 
          left: `${bubble.x}%`,
          bottom: `100px`,
          transform: `translateY(-${bubble.y}px)`,
          opacity: bubble.isFading ? 0 : 1
        }}>
          {bubble.text}
        </div>
      ))}
    </div>

    <div className="sideTextContainer">
      <div className="sideTextWrapper">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="sideText">
            I N H A L E        /        E X H A L E
          </div>
        ))}
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={`duplicate-${i}`} className="sideText">
            I N H A L E        /        E X H A L E
          </div>
        ))}
      </div>
    </div>

    </div>
  )
}



