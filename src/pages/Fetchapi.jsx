import React, { useEffect, useState } from 'react'

function Fetchapi({addtocard}) {
    const [data , setdata] = useState([])
    // const [card,setcard] = useState([])

    // const addtocard =(movie)=>{
    //     setcard ([...card,movie])
    // }
    useEffect (()=>{
        const fetchapi = async ()=>{
            const api = await fetch ("https://api.themoviedb.org/3/tv/airing_today?api_key=ad2faec3b5c2887911760f281e2f7cef")
            const res = await api.json()
            setdata(res.results)
        }
        fetchapi()
    },[])

  return (
    <div>

    {/* <div className='bg-blue-400 w-full grid grid-cols-4 py-6' >
        {
            card.map(mycard=>(
                <div
        class="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-2xl overflow-hidden mx-auto mt-4">
        <div class="aspect-[3/2]">
            <img src={`https://image.tmdb.org/t/p/w500${mycard.backdrop_path}`}class="w-full h-full object-cover rounded-lg" />

        </div>

        <div class="p-6">
          <h3 class="text-2xl text-slate-900 font-semibold">{mycard.id}</h3>

          <div class="mt-8 flex items-center">
            <h3 class="text-xl text-slate-900 font-semibold flex-1">$150.90</h3>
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
    </div> */}

      <div className='grid grid-cols-4'>
        {
        data.map(movie=>(
            <div
      class="bg-white shadow-sm border border-gray-200 p-2 w-full max-w-sm rounded-lg overflow-hidden mx-auto mt-4">
      <div class="aspect-[3/2]">
        <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}class="w-full h-full object-cover rounded-lg" />
      </div>
      <div class="p-4 text-center">
        <h3 class="text-xl font-bold">{movie.id}</h3>
        <p class="mt-3 text-sm text-slate-500 leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed auctor auctor
          arcu,
          at fermentum dui. Maecenas</p>
        <button type="button"
          onClick={()=>{addtocard(movie)}} class="mt-6 px-4 py-2.5 w-full bg-blue-400 w-full rounded-lg text-white text-sm tracking-wider font-medium border-none outline-none bg-blue-600 hover:bg-blue-700 cursor-pointer">add to cart</button>
      </div>
    </div>
        ))
      }
      </div>

    </div>
  )
}

export default Fetchapi
