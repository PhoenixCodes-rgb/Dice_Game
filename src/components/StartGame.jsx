import React from 'react'

const StartGame = ({setIsGameStarted}) => {
  return (
    <div className='flex justify-center items-center gap-2  min-h-screen ' >
        <div>
            <img src="/images/dices.png" alt="dice_img"/>
        </div>
        <div className='flex flex-col justify-end items-end  gap-4' >
            <h1 className='font-extrabold text-6xl tracking-wide' >DICE GAME</h1>
            <button className='text-white bg-black px-8 py-2 rounded-sm hover:cursor-pointer hover:scale-95'
            onClick={() => {
              setIsGameStarted(true)
            }}  > Play Now </button>
        </div>
    </div>
  )
}

export default StartGame