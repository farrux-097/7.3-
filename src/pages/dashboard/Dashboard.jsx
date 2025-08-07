import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
    <>
        <div className='flex'>
            
            <div className='sidebar w-[300px] h-[100vh] bg-gray-500 sticky top-0 left-0'>
                <h2>Dashboard</h2>
                <ul>
                    <li>
                        <NavLink end = {true} to={''} className={({isActive}) => `${isActive ? 'text-white ': ""}`}>
                            Statistic
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'user'} className={({isActive}) => `${isActive ? 'text-white ': ""}`}>
                             User    
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'contact'} className={({isActive}) => `${isActive ? 'text-white ': ""}`}>
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'movie'} className={({isActive}) => `${isActive ? 'text-white ': ""}`}>
                            Movie
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to={'help'} className={({isActive}) => `${isActive ? 'text-white ': ""}`}>
                            Help
                        </NavLink>
                    </li>
                </ul>
            </div>
            <div className='flex-1'>
                <Outlet/>
            </div>
        </div>
    </>
  )
}

export default Dashboard