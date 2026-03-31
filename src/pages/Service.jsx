import React from 'react'
import { users } from '../data/user'

function Service() {
  return (
    <div className='grid grid-cols-5'>
      {
        users.map(user=>(
            <div>
                  <div class="w-32 h-32 rounded-full overflow-hidden bg-gray-50 inline-block">
                      <img src={user.image} class="w-full h-full" />
                  </div>

                  <div class="py-4">
                      <h4 class="text-slate-900 text-base font-semibold">{user.name}</h4>
                      <p class="text-slate-600 text-[13px] mt-1.5">{user.email}</p>
                  </div>
              </div>
        ))
      }
    </div>
  )
}

export default Service
