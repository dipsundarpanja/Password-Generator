import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Route, Routes } from 'react-router-dom'
import {  Router } from 'react-router-dom'
import Home from './Pages/Home.jsx'

function App() {
  return (
    <>
        <Routes>
        <Route path='/' element={<Home />} />
       </Routes>
    </>
  )
}

export default App
