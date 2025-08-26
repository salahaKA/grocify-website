import React from 'react'
import Home from './Compenents/Home/Home'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
// import Navbar from './Compenents/Navbar/Navbar'
// import Navbar from './Compenents/Navbar/Navbar'


const App = () => {
  return (
    <div>
      <h1 className=''>
        <Home/>
      </h1>
    </div>
  )
}

export default App