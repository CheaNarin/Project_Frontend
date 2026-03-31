import React, { useState } from 'react'

function Usestate() {
    const [count, setcount] = useState(0)
    let decrease = ()=>{
      if(count>0){
        setcount(count-1)
      }
      else{
        setcount(0)
      }
    }
  return (
    <div>
      <h1 className='text-center font-bold text-4xl'>UseState</h1>
      <h1 className='text-center text-5xl font-bold text-red-400'>{count}</h1>
      <div className='flex gap-3.5 justify-center pt-3'>
        <button onClick={()=>(setcount(count+1))} className='bg-pink-500 rounded-[10px] px-2 py-2 '>Incrase</button>
      {/* <button onClick={()=>(setcount(count-1))} className='bg-pink-500 rounded-[10px] px-2 py-2'>Decrease</button> */}
      <button onClick={decrease} className='bg-pink-500 rounded-[10px] px-2 py-2'>Decrease</button>
      </div>
    </div>

  )
}

export default Usestate
