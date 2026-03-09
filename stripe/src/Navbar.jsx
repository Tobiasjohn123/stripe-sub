import React from 'react'
import { useGlobalContext } from './context'
import logo from "./assets/logo.svg"
import { FaBars } from 'react-icons/fa'
import sublinks from './data'

const Navbar = () => {
  const {openSubmenu2, openSidebar, closeSubmenu} = useGlobalContext()
  return(
    <>
     
     <div className="navbar">
      <img src={logo} alt="stripe" className="logo" />
      <div className="nav-links">
        {sublinks.map((item)=>{
          const {page} = item
          return(
            <div className="nav-link" key={item.page} onMouseEnter={(e) => {
              const tempBtn = e.target.getBoundingClientRect()
              const center = (tempBtn.left + tempBtn.right) / 2
              const bottom = tempBtn.bottom - 3
              console.log('hovered', page )
              openSubmenu2(page, { center, bottom })
            }} onMouseLeave={closeSubmenu}>
              {page}
            </div>
          )
        })}
      </div>
      <button className="toggle-btn" onClick={openSidebar}>
        <FaBars />
      </button>
 
     </div>
    </>
 
  ) 
}

export default Navbar
