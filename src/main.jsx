import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Providecontext from './usecontext/Providecontext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Providecontext/> */}
    <App/>
  </StrictMode>,
)
