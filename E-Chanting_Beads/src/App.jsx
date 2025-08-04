import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/gaurNitay.jpg'
import './App.css'

function App() {
  let [count, setCount] = useState(105)
  let [counts, setCounts] = useState(0)
  
    if (count > 108 ){
      counts = counts + 1
      setCounts(counts)
      setCount(0)
  }

  return (
    <>      
      <img src={viteLogo} className="logo" alt="Vite logo" />
      
      <h1>Chant Hare Krishna Maha-mantra</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          You are on Bead {count}
        </button> 
        <h3>Rounds Completed: {counts}</h3>
        <p>
          Chant minimum 16 rounds of Hare Krishna Maha-mantra daily.
        </p>
      <a href='https://www.youtube.com/watch?v=yRD8ODr8uBk' target="_blank">
        Let's chant with Giriraj Swami Maharaj!!
      </a>
      </div>
    </>
  )
}

export default App
