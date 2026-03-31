import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Detailpage() {
  const [data, setdata] = useState(null)
  const { id } = useParams()

  useEffect(() => {
    const fetchapi = async () => {
     const api = await axios.get( `https://api.themoviedb.org/3/movie/${id}?api_key=ad2faec3b5c2887911760f281e2f7cef`)
       
     setdata(api.data)
     
    }
    fetchapi()
  }, [id])

  if (!data) {
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <div className="w-12 h-12 border-4 border-gray-300 border-t-red-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  const bgImage = data.backdrop_path
    ? `https://image.tmdb.org/t/p/original${data.backdrop_path}`
    : `https://image.tmdb.org/t/p/original${data.poster_path}`

  return (
    // <div
    //   className="h-screen w-full bg-cover bg-center relative"
    //   style={{ backgroundImage: `url(${bgImage})` }}
    // >
    //   {/* 🔥 Gradient Overlay */}
    //   <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

    //   {/* 🔥 Content */}
    //   <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        
    //     {/* Poster */}
    //     <img
    //       src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
    //       alt={data.title}
    //       className="hidden md:block w-72 rounded-xl shadow-2xl mr-10"
    //     />

    //     {/* Info */}
    //     <div className="max-w-2xl text-white">
          
    //       {/* Title */}
    //       <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
    //         {data.title}
    //       </h1>

    //       {/* Genres */}
    //       <div className="flex flex-wrap gap-2 mb-4">
    //         {data.genres?.map((g) => (
    //           <span
    //             key={g.id}
    //             className="bg-white/20 px-3 py-1 rounded-full text-sm"
    //           >
    //             {g.name}
    //           </span>
    //         ))}
    //       </div>

    //       {/* Info */}
    //       <div className="flex gap-4 text-sm text-gray-300 mb-4">
    //         <span>{data.release_date}</span>
    //         <span>{data.runtime} min</span>
    //         <span className="text-yellow-400 font-semibold">
    //           ⭐ {data.vote_average}
    //         </span>
    //       </div>

    //       {/* Overview */}
    //       <p className="mb-6 text-gray-200 leading-relaxed">
    //         {data.overview}
    //       </p>

    //       {/* Buttons */}
    //       <div className="flex gap-4">
    //         <button className="bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg font-semibold shadow-lg">
    //           ▶ Play
    //         </button>
    //         <button className="bg-gray-700 hover:bg-gray-800 transition px-6 py-3 rounded-lg font-semibold">
    //           + My List
    //         </button>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div
      className="h-screen w-full bg-cover bg-center relative"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-10 text-white">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold mb-4">
            {data.title}
          </h1>

          <p className="text-lg mb-4">
            {data.overview}
          </p>

          <p className="mb-2">
            ⭐ Rating: {data.vote_average}
          </p>

          <p className="mb-4">
            📅 Release: {data.release_date}
          </p>

          <button className="bg-red-600 px-6 py-3 rounded hover:bg-red-700">
            ▶ Play Trailer
          </button>
        </div>
      </div>
    </div>
  )
}

export default Detailpage