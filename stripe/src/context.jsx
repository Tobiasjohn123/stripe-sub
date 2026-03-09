import React, { useState, useContext, createContext, useRef } from 'react'
import sublinks from './data'

const  AppContext = createContext()

const AppProvider = ({children}) => {

const [page, setPage] = useState({
  page: '',      // Name of the page (e.g., "products")
  links: []      // Array of links for that page
})
const [location, setLocation] = useState({})
const [isSidebarOpen, setIsSidebarOpen] = useState(false)
const [isSubmenuOpen, setIsSubmenuOpen] = useState(false)

const timeoutRef = useRef(null)

const openSidebar = () => {
  setIsSidebarOpen(true)
}
const closeSidebar = () => {
  setIsSidebarOpen(false)
}
const openSubmenu = () => {
  setIsSubmenuOpen(true)
}
const closeSubmenu = () => {
  timeoutRef.current = setTimeout(() => {
    setIsSubmenuOpen(false)
  }, 300) // 300ms delay
}

const clearSubmenuTimeout = () => {
  if (timeoutRef.current) {
    clearTimeout(timeoutRef.current)
  }
}


const openSubmenu2 = (text, coordinates) => {
  // Find the page data from sublinks
  // Set isSubmenuOpen to true
  // Set the page state
  if (timeoutRef.current) {
    clearTimeout(timeoutRef.current)
  }
  const pageData = sublinks.find((link) => link.page === text)
  setPage(pageData)
  setLocation(coordinates)
  setIsSubmenuOpen(true)
  
}
return (
    <AppContext.Provider value={{

        isSidebarOpen,
        isSubmenuOpen,
        page,
        location,
        openSidebar,
        closeSidebar,
        openSubmenu,
        openSubmenu2,
        closeSubmenu,
        clearSubmenuTimeout

    }}>
        {children}
       
    </AppContext.Provider>
)

}

export const useGlobalContext = () =>{
    return useContext(AppContext)
}
export {AppProvider}

 