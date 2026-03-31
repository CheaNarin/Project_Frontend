import React, { useContext } from 'react'
import { Mycontext } from './Providecontext'

function Usecontext() {
    const data= useContext(Mycontext)
  return (
    <div>
      {
        data.map(e=>(
            <div>
                id:{e.id}<br/>
                name:{e.name}<br/>
                gender:{e.gender}<br/>
                salary:{e.salary}
            </div>

        ))
      }
    </div>
  )
}

export default Usecontext
