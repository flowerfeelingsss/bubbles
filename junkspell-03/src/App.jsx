import { useState } from 'react'
import './App.css'

export default function App() {
  const [currentText, setCurrentText] = useState("")
  const [bubbleWords, setBubbleWords] = useState([])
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
                x: Math.random() * 100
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
          bottom: `0px` }}>
          {bubble.text}
        </div>
      ))}
    </div>

    </div>
  )
}



//if (e.key === " " && currentText.trim() !== "") {