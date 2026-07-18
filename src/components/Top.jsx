import React, { useState } from 'react'

const Top = ({score,selectNum,setSelectNum,error}) => {
    const numbers = [1,2,3,4,5,6];
  return (
     <div className="flex gap-4 mt-6 justify-between pr-6 pl-6">
        <div className='flex flex-col'  >
            <p className='text-center text-6xl font-semibold' > {score} </p>
            <h2 className='font-medium' > Total Score </h2>
        </div>

       <div className="flex gap-4 flex-col items-end" >
         <div  className='flex gap-4' >
            {
            numbers.map((num) => (
                <div key={num} onClick={() => {
                    setSelectNum(num);
                }} className={num === selectNum ? 'h-16 w-16 border-2 border-black border-solid text-white bg-black font-semibold flex justify-center items-center  hover:cursor-pointer' : 'h-16 w-16 border-2 border-black border-solid font-semibold flex justify-center items-center  hover:cursor-pointer'} > 
                    {num}
                </div>
            ))
        }
         </div>

        <p className={`font-semibold ${error ? "text-red-600" : ""}`}>
             {error ? "You have not selected any number" : "Select Number"}
        </p>

       </div>
    </div>
  )
}

export default Top