import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <>
        <header className='w-full py-[22px] shadow-md '>
            <div className="container">
             <div className='flex items-center gap-4'>
                <NavLink to={'/'} className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`}>
                    Home
                </NavLink>
                <NavLink to={'/about'} className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`}>
                    About
                </NavLink>

                <NavLink to={'/login'} className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`}>
                    Login
                </NavLink>
            </div>
         </div>
        </header>
    </>
  )
}

export default Header