import { useState } from 'react'
import './App.css'

export default function App() {
  const [inputWord, setInputWord] = useState("")
  const [bubbleWords, setBubbleWords] = useState([])
  return (
    
    <div className="app">
      <input className="wordInput" value={inputWord} onChange={(e) => setInputWord(e.target.value)} onKeyDown={(e) => {
        if (e.key === " ") {
          e.preventDefault()
          setBubbleWords(prev => [...prev, inputWord])
          setInputWord("")
        }
      }} />
    </div>
  )
}


