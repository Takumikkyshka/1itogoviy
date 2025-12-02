import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'

export default function Sale() {

    const [discountProducts, setDiscountProducts] = useState([])

    useEffect(() => {
        async function getProductsFromApi(){

            const resp = await fetch('http://localhost:3333/products/all')
            const data = await resp.json()

            const discountedProducts = data.filter(product => product.discont_price !== null)
            setDiscountProducts(discountedProducts)
        }

        getProductsFromApi()
    }, [])

    const discount4 = discountProducts.slice(0, 4)
    console.log(discount4)

    function getDiscount(product){
        const discountPercent = Math.round((1 - product.discont_price / product.price) * 100)
        return discountPercent
    }


  return (
    <div className='px-10 pb-20'>
        <div className='flex justify-between'>
            <h3 className='text-6xl font-bold'>Sale</h3>
            <div className='flex items-end'>
                <NavLink className='text-gray-400 border px-4 py-2 rounded-b-sm' to='/sale' >All sale</NavLink>
            </div>
        </div>
        <div className='flex gap-8 justify-between mt-10'>
            {
                discount4.map(discount => (
                    <NavLink key={discount.id} to={`/products/${discount.id}`}>
                        <div className='max-w-[316px] relative border rounded-sm border-[#DDDDDD] pb-8'>
                            <img className='w-[316px] h-[284px]' src={`http://localhost:3333/${discount.image}`}></img>
                            <p className='bg-green-600 px-2 text-center text-white text-xl font-semibold rounded-sm absolute top-2 right-2'>-{getDiscount(discount)}%</p>
                            <div className='flex flex-col mt-5 justify-center'>
                                <p className='truncate max-w-[250px] mx-auto'>{discount.title}</p>
                                <div className='flex items-end mt-4'>
                                    <p className='ml-8 mr-4 text-4xl font-bold'>${discount.discont_price}</p>
                                    <p className='line-through'>${discount.price}</p>
                                </div>
                            </div>
                        </div>
                    </NavLink>
                ))
            }
        </div>
    </div>
  )
}
