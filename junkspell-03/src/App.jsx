
import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const [currentText, setCurrentText] = useState("")
  const [bubbleWords, setBubbleWords] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      setBubbleWords(prev =>
        prev.map(bubble => ({
          ...bubble,
          y: bubble.y + 1,
          x: bubble.x + bubble.vx
        }))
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
                x: Math.random() * 100,
                y: 0,
                vx: (Math.random() - 0.5) * 0.1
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



//if (e.key === " " && currentText.trim() !== "") {