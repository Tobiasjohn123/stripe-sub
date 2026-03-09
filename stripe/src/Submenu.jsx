import React, { useRef, useEffect } from 'react'
  import { useGlobalContext } from './context'
const Submenu = () => {

  const {isSubmenuOpen, page, location, closeSubmenu, clearSubmenuTimeout} = useGlobalContext()
  const container = useRef(null)
  useEffect(() => {
    const submenu = container.current
    const { center, bottom } = location
    submenu.style.left = `${center}px`
    submenu.style.top = `${bottom}px`
    submenu.style.transform = 'translateX(-50%)'
  }, [page, location])
  return (
    <aside className={isSubmenuOpen ? "submenu show" : "submenu"} ref={container} onMouseEnter={clearSubmenuTimeout} onMouseLeave={closeSubmenu}>
      <h4>{page.page}</h4>  {/* Display the page name */}
      <div className="submenu-center">
        {page.links && page.links.map((link, index) => {
          const {label, icon, url} = link
          return <a key={index} href={url}>{icon} {label}</a>
        })}
      </div>
    </aside>
  )
}

export default Submenu
