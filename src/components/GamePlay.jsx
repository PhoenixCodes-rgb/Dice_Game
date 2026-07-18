import React, { useState } from 'react'
import Top from './Top'
import Body from './Body';

const GamePlay = () => {

    const [score,setScore] = useState(0);
    const [selectNum,setSelectNum] = useState(null)
    const [currDice,setCurrDice] = useState(1)
    const [showRules,setShowRules] = useState(false);
    const [error,setError] = useState("");

  return (
    <div className="w-full max-w-7xl mx-auto px-6" >
        <Top score={score} selectNum={selectNum} setSelectNum={setSelectNum} error={error}/>
        <Body currDice={currDice}
         setCurrDice={setCurrDice} 
         showRules={showRules}
          selectNum={selectNum}
           setScore={setScore}
            setError={setError} setSelectNum={setSelectNum} setShowRules={setShowRules} />
    </div>
  )
}

export default GamePlay