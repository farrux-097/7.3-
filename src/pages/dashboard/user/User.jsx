import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const User = () => {
  return (
    <div>
        <h2>User</h2>
        <div className='flex items-center justify-center gap-4'>
        <NavLink end={true} className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`} to={''}>Active</NavLink>
        <NavLink className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`} to={'archive'}>Archive</NavLink>
        <NavLink className={({isActive}) => `${isActive ? 'text-yellow-500 ': ""}`} to={'deleted'}>Deleted</NavLink>

        </div>
        <Outlet/>
    </div>
  )
}

export default User