import React from 'react'
import { NavLink } from 'react-router'

export default function Promo() {
  return (
    <div className='pb-20'>
        <div className='pt-6 max-h-[600px] min-h-[600px]' style={{ backgroundImage: `url('/src/assets/img.png')` }}>
            <p className='text-white text-[86px] font-bold px-10 py-10'>Amazing Discounts <br></br> on Garden Products!</p>
            <NavLink className='bg-green-600 text-white mx-10 px-14 py-4 text-xl font-semibold rounded-sm' to="/products">Check out</NavLink>
        </div>
    </div>
  )
}
