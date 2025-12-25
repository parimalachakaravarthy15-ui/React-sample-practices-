import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import Todolist from './Components/Todolist'
import Slider from './Slidshow/Slider'
import One from './one'

function App() {
  
  return (
    <>
      <Navbar />
      <Todolist />
      <Slider/> 
      <One/>
    </>
  )
}

export default App
