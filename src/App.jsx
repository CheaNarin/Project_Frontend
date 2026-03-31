import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'


import Contact_us from './pages/Contact_us'
import Navbar from './components/Navbar'
import State_prob from './pages/State_prop'
import Notfound from './components/Notfound'
import Login from './pages/Login'
import MYUseEffect from './pages/MyUseEffect'
import Service from './pages/Service'
import Json from './pages/json'
import Fetchapi from './pages/Fetchapi'
import Cart from './pages/cart'
import Axios from './pages/Axios'
import Detailpage from './pages/Detailpage'


function WithOutNavbar() {
  return (
  <div>
      <Outlet/>
  </div>
  )
}

function WithNavbar() {
  return(
    <div>
      <Navbar/>
      <Outlet/>
    </div>
  )
}


function App() {
  
  const [cart,setcart] = useState([])
  
  const myaddtocard=(movie)=>{
    setcart([...cart,movie])
  }

  console.log(cart)
  return (
    <>
      <BrowserRouter>
    
      
      <Routes>
      <Route element={<WithNavbar/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/stateprob' element={<State_prob/>}/>
          <Route path='/useeffect' element={<MYUseEffect/>}/>
          <Route path='/contact' element={<Contact_us/>}/>
          <Route path='/service' element={<Service/>}/>
          <Route path='/json' element={<Json/>}/>
          <Route path='*' element={<Notfound/>}/>
          <Route path='/api' element={<Fetchapi addtocard={myaddtocard} />}/>
          <Route path='/cart' element={<Cart mycart={cart}/>}/>
          {/* page defaul to create page detail page*/}
          <Route path='/axios' element={<Axios/>}/>
          <Route path='/axios/:id' element={<Detailpage/>}/>


      </Route>
      <Route element={<WithOutNavbar/>}>
          <Route path='/login' element={<Login/>}/>
      </Route>
        
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
