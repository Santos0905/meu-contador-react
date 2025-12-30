import { useState } from 'react'
import './App.css'

function App() {
  
  const [count, setCount] = useState<number>(0);

  return (
    <div className="container">
      <h1>Bem-vindo ao meu Contador!</h1>
      
      <div className="card">
        <p>O valor atual é: <strong>{count}</strong></p>
        
        <button 
          className="btn-counter" 
          onClick={() => setCount((prev) => prev + 1)}
        >
          Incrementar número
        </button>
      </div>
    </div>
  )
}

export default App