import React, { useEffect, useState } from 'react'
import { products } from '../data/Product'


function Home() {
  const[count,setcount]=useState(0)
  // const[search,setsearch]=useState('')

const useData =()=>{
  useEffect(()=>{
    console.log("Hello girl")
  })
}

useData()
useData()

  // const searchdata = products.filter()
  return (
  
    <div>
      <button onClick={()=>(setcount(count+1))}>Click me{count}</button>
      <div className='grid grid-cols-4 gap-2'>
        {/* <input type="text"  onChange={(p)=>{}}/> */}
      
        {
          products.map(pro=>(
            <div
        class="bg-white border border-gray-200 shadow-md  max-w-sm rounded-2xl overflow-hidden mx-auto mt-4">
        <div class="aspect-[3/2]">
          <img src={pro.image} class="w-full h-full object-cover rounded-2xl " />
        </div>

        <div class="p-6">
          <h3 class="text-2xl text-slate-900 font-semibold"> {pro.name}</h3>

          <div class="mt-8 flex items-center">
            <h3 class="text-xl text-slate-900 font-semibold flex-1">{pro.price}</h3>
            <div class="bg-pink-100 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 fill-pink-600" viewBox="0 0 64 64">
                <path
                  d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                  data-original="#000000"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
          ))
        }
    </div></div>
  )
}

export default Home
