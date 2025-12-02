import React from 'react'
import { NavLink } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className='my-20'>
      <div>
        <div className='flex justify-center mb-8'>
          <img src="/src/assets/4.svg"></img>
          <img src="/src/assets/404.png"></img>
          <img src="/src/assets/4.svg"></img>
        </div>
        <div className='flex flex-col justify-center items-center'>
          <p className='text-center text-6xl font-bold'>Page Not Found</p>
          <p className='text-xl text-center max-w-[600px] mt-4'>We’re sorry, the page you requested could not be found. Please go back to the homepage.</p>
          <NavLink to="/" className={'bg-green-600 w-[210px] text-center text-white mt-8 py-4 px-14 rounded-sm'}>Go Home</NavLink>
        </div>
      </div>
    </div>
  )
}
