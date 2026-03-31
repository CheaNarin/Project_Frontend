import React, { useEffect, useState } from 'react'

function MYUseEffect() {
  // const[count,setcount] = useState(0)
   const[data,setdata] = useState([])
  

  // useEffect(()=>{
  //   console.log("count number ",count)
  // })
  // fix api
  //async can fix jern dg knog pel tea 1
  useEffect(()=>{
    const fetchApi = async ()=>{
      const res = await fetch('https://thoenthonny.github.io/Userapi/data.json')
      const req = await res.json()
      setdata(req)
    }
    fetchApi()
  })

  return (
    <div className='grid grid-cols-3'>
      {/* <h1 className='text-center'>{count}</h1>
      <div className='flex justify-center items-center'>
        <button onClick={()=>{setcount(count+1)}}>Click ME</button>
      </div> */}
      {
        data.map(e=>(
          <div
            class="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
            <div class="aspect-[3/2]">
                <img src={e.profile} class="w-full h-full object-cover" alt="Card image" />
            </div>

            <div class="p-6">
                <h3 class="text-slate-900 text-xl font-semibold">{e.name}</h3>
                <p class="mt-3 text-sm text-slate-500 leading-relaxed">{e.gender}
                </p>
                <button type="button"
                    class="mt-6 px-6 py-2.5 rounded-lg text-white text-sm font-medium tracking-wider border-none outline-none bg-blue-600 hover:bg-blue-700 active:bg-blue-600 cursor-pointer">View</button>
            </div>
        </div>
        ))
      }
    </div>
  )
}

export default  MYUseEffect
