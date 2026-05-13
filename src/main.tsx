import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SmartCounter from './EjerciciosRamiro/SmartCounter.jsx'
import RegisterForm from './EjerciciosRamiro/RegisterForm.jsx'
import { UserSearch } from './EjerciciosRamiro/UserSearch.jsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SmartCounter />
    <RegisterForm />
    <UserSearch />
  </StrictMode>,
)