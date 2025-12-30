import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import './components/cardsusingfuncprops/Footer.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App ename="friend" esalary={33333}/>
  </StrictMode>,
)
