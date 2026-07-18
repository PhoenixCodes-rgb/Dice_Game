import React from 'react'

const Body = ({currDice,setCurrDice,showRules,selectNum,setScore,setError,setSelectNum,setShowRules}) => {


    const changeDice = () => {

        if(selectNum === null){
            setError("You have not selected any number")
            return
        }
        setError("");

        const newDice = Math.floor((Math.random()*6 ) + 1 );
        setCurrDice(newDice);

        if(newDice === selectNum){
            setScore((prevScore) => {
                return prevScore + selectNum;
            })
        }else{
            setScore((prevScore) => {
                return prevScore - 2;
            })
        }
        setSelectNum(null);
    }

    const resetScore = () => {
        setScore(0);
    }

  return (
    <div className='flex flex-col gap-4 justify-center items-center py-10' >
        <div>
            <img  onClick={changeDice} src={`/images/dices/dice_${currDice}.png`} />
        </div>
        <div>
            <p className='font-semibold text-2xl' >Click on dice to roll</p>
        </div>
        <div>
            <button className='flex min-w-50 py-1.5 rounded-sm justify-center items-center font-semibold  border-2 hover:cursor-pointer hover:scale-95 border-black transition-all duration-200 '
            onClick={resetScore}>Reset Score </button>
        </div>
        <div>
            <button  onClick={() => setShowRules(!showRules)}
            className='flex min-w-50 py-1.5 rounded-sm bg-black text-white justify-center items-center border-2 hover:cursor-pointer hover:scale-95 border-black transition-all duration-200 '>{showRules ? "Hide Rules" : "Show Rules"}</button>
        </div>
        {
            showRules && (
        <div className='flex flex-col gap-4 bg-teal-100 list-none rounded-sm p-4' >
            <div> <p className='font-bold text-2xl' > How to play Dice Game </p> </div>
            <div> 
                <ul>
                    <li>Select any number</li>
                    <li>Click on dice image</li>
                    <li>After clicking on dice , if you chose the correct number score increases by chosen number</li>
                    <li>if your guess the wrong number , your score will be reduced by 2</li>
                </ul>
            </div>
        </div>
    )
        }

    </div>
  )
}

export default Body