import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Profile from './pages/Profile'
import Home from './pages/Home'

const App = () => {
  return (
    <Routes>
      <Route path ="/" element={<Home/>}/>
      <Route path ="/profile" element={<Profile/>}/>
    </Routes>
  )
}

export default App