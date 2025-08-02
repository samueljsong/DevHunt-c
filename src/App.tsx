import { Routes, Route } from 'react-router-dom'
import { LoginPage } from './pages/LoginPage'
import { HomePage } from './pages/HomePage'
import { SignupPage } from './pages/SignupPage'
import { DemoPage } from './pages/DemoPage'
import './App.css'

function App() {

  return (
    <>
        <div className='app-container'>
            <Routes>
                <Route path='/'       element={<HomePage/>} />
                <Route path='/login'  element={<LoginPage/>} />
                <Route path='/signup' element={<SignupPage/>} />
                <Route path='/demo'   element={<DemoPage/>} />
            </Routes>
        </div>
    </>
  )
}

export default App
