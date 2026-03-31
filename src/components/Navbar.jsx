import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className=' shadow px-[50px] flex justify-between items-center h-25 bg-blue-200'>
      <div>
      <img width="50px" src="https://thumbs.dreamstime.com/z/eps-438764024.jpg?ct=jpeg" alt="" />
      </div>
      <div className='flex gap-5'>
        <Link to='/'>Home</Link>
        <Link to='/stateprob'>state prop</Link>
        <Link to='/useeffect'>MyUseEffect</Link>
        {/* <Link to='/contact'>Contact_us</Link> */}
       {/* <Link to='/service'>Service</Link> */}
       <Link to='/json'>Json</Link>
       <Link to='/api'> FetchApi</Link>
       <Link to='/cart'>Cart</Link>
       <Link to='/axios'>Axios</Link>
       
       
      </div> 
      <div className='flex gap-5'>
      <Link to='/Login'><button className='shadow px-2 py-2 rounded-2xl  bg-blue-800' >Login</button></Link>
      <button className='shadow px-2 py-2 rounded-2xl bg-blue-800'>Register</button>
      </div>
    </div>
  )
}

export default Navbar
