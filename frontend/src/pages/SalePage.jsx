import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'


export default function SalePage() {

    const dispatch = useDispatch()

        function reduxAddToCart(e, product){
            e.preventDefault()
            dispatch(addToCart({...product, quanity: 1}))
        }

    const [discountProducts, setDiscountProducts] = useState([])
    const [priceFrom, setPriceFrom] = useState('')
    const [priceTo, setPriceTo] = useState('')
    const [sortedBy, setSortedBy] = useState('Default')
    const [filtered, setFiltered] = useState([])

    useEffect(() => {
        async function getProductsFromApi(){

            const resp = await fetch('http://localhost:3333/products/all')
            const data = await resp.json()

            const discountedProducts = data.filter(product => product.discont_price !== null)
            setDiscountProducts(discountedProducts)
        }

        getProductsFromApi()
    }, [])

    function getDiscount(product){
        const discountPercent = Math.round((1 - product.discont_price / product.price) * 100)
        return discountPercent
    }

    useEffect(() => {

        let resultFilter = [...discountProducts]

        if(priceFrom){
            resultFilter = resultFilter.filter(product =>{
                const price = product.discont_price || product.price
                return price >= parseInt(priceFrom)
            })
        }

        if(priceTo){
            resultFilter = resultFilter.filter(product => {
                const price = product.discont_price || product.price
                return price <= parseInt(priceTo)
            })
        }


        if(sortedBy == "PriceUp"){
            resultFilter = resultFilter.sort((a, b) => {
                const priceA = a.discont_price || a.price
                const priceB = b.discont_price || b.price
                return priceA - priceB
            })
        }

        if(sortedBy == "PriceDown"){
            resultFilter = resultFilter.sort((a, b) => {
                const priceA = a.discont_price || a.price
                const priceB = b.discont_price || b.price
                return priceB - priceA
            })
        }

        if(sortedBy == "Default"){
            console.log('Проверка')
        }


        setFiltered(resultFilter)

    }, [discountProducts, priceFrom, priceTo, sortedBy])

  return (
    <div className='px-10 pb-20 mt-31'>
        <div className='flex justify-between'>
            <h3 className='text-6xl font-bold'>Sale</h3>
        </div>
        <div className='mt-10 flex'>
            <div className='flex items-center'>
                <p className='text-xl font-semibold'>Price</p>
                <input type="number" placeholder='from' value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} className='mx-4 w-[120px] h-[35px] border py-2 pl-4 border-[#DDDDDD] rounded-sm'></input>
                <input type="number" placeholder='to' value={priceTo} onChange={(e) => setPriceTo(e.target.value)} className=' w-[120px] h-[35px] border py-2 pl-4 border-[#DDDDDD] rounded-sm'></input>
            </div>
            <div className='flex items-center mx-4'>
                <p className='text-xl font-semibold'>Sorted</p>
                <select value={sortedBy} onChange={(e) => setSortedBy(e.target.value)} className='border rounded border-[#DDDDDD] ml-4 py-2 pl-4 w-[200px]'>
                    <option value="Default">Default</option>
                    <option value="PriceUp">Price Low to High</option>
                    <option value="PriceDown">Price High to Low</option>
                </select>
            </div>
        </div>
        <div className='flex flex-wrap gap-8 justify-between mt-10'>
            {
                filtered.map(discount => (
                    <div key={discount.id} className='w-[270px] relative border rounded-sm border-[#DDDDDD] pb-8'>
                        <NavLink to={`/products/${discount.id}`}>
                            <img className='w-[316px] h-[284px]' src={`http://localhost:3333/${discount.image}`}></img>
                            <p className='bg-green-600 px-2 text-center text-white text-xl font-semibold rounded-sm absolute top-2 right-2'>-{getDiscount(discount)}%</p>
                            <div className='flex flex-col mt-5 justify-center'>
                                <p className='truncate max-w-[250px] mx-auto'>{discount.title}</p>
                                <div className='flex items-end mt-4'>
                                    <p className='ml-8 mr-4 text-4xl font-bold'>${discount.discont_price}</p>
                                    <p className='line-through'>${discount.price}</p>
                                </div>
                            </div>
                        </NavLink>
                        <button onClick={(e) => reduxAddToCart(e, discount)} className='absolute bottom-40 left-9 bg-green-600 hover:bg-gray-500 text-white px-13 py-3 rounded-sm font-semibold transition-colors'> Add to cart </button>
                    </div>
                ))
            }
        </div>
    </div>
  )
}
