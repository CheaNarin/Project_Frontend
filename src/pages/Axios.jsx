import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Axios() {

  const [data, setdata] = useState([])

  useEffect(() => {
    const fetchapi = async () => {
      const api = await axios.get("https://api.themoviedb.org/3/discover/movie?api_key=ad2faec3b5c2887911760f281e2f7cef")
      setdata(api.data.results)
    }
    fetchapi()
  })

  return (
    <div className='grid grid-cols-4'>
      {
        data.map(movie => (
          <div
            class="bg-white border border-gray-200 shadow-md w-full max-w-sm rounded-2xl overflow-hidden mx-auto mt-4">
            <div class="aspect-[3/2]">
              <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} class="w-full h-full object-cover rounded-lg" />

            </div>

            <div class="p-6">
              <h3 class="text-2xl text-slate-900 font-semibold">{movie.id}</h3>

              <div class="mt-8 flex items-center">
                <h3 class="text-xl text-slate-900 font-semibold flex-1">{movie.original_title}</h3>
                
                <div>
                  <Link to={`/axios/${movie.id}`}>
                    <button
                      class="align-middle select-none font-sans font-bold text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none text-xs py-3 px-6 rounded-lg bg-gray-900 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none"
                      type="button">
                      {movie.vote_average} ⭐
                    </button>

                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default Axios
