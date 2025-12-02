import React from 'react'
import { NavLink } from 'react-router'

export default function Header() {
  return (
    <div>
      <div className='flex py-7 items-center justify-between px-10'>
        <NavLink to="/"><img src='/src/assets/logo.svg' alt='Logo'></img></NavLink>
        <nav className='gap-8 flex'>
          <NavLink className="text-xl" to="/">Main Page</NavLink>
          <NavLink className="text-xl" to="/categories">Categories</NavLink>
          <NavLink className="text-xl" to="/products">All products</NavLink>
          <NavLink className="text-xl" to="/sale">All sales</NavLink>
        </nav>
        <NavLink to="/cart"><img src='/src/assets/icon.svg' alt='Logo'></img></NavLink>
      </div>
    </div>
  )
}
