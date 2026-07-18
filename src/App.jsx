import React, { useState } from 'react'
import StartGame from './components/StartGame'
import GamePlay from './components/GamePlay'


const App = () => {
  const [isGameStarted, setIsGameStarted] = useState(false);
  return (
    <div>
      {isGameStarted ? (
        <GamePlay />
      ) : (
        <StartGame setIsGameStarted={setIsGameStarted}/>
      )}
    </div>
  )
}

export default App