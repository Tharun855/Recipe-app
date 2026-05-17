import React from 'react'
import './styles/Navbar.css'
const Navbar = ({toggleDarkMode,darkMode}) => {
  return (
    <div className='navbar'>
         <a href='Home.jsx' style={{textDecoration:'none', color:"white"}}><h1 className='logo'>Recipe Finder</h1></a>
         <button onClick={toggleDarkMode} className='dark-btn'>
          {
            darkMode ? "Light Mode" : "Dark Mode"
          }
         </button>
      </div>
  )
}

export default Navbar