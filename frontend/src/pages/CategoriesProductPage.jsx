import React, { useEffect, useState } from 'react'
import { NavLink, useParams } from 'react-router'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import NotFoundPage from './NotFoundPage'

export default function CategoriesProductPage() {

    const dispatch = useDispatch()
    const { id } = useParams()

    const [productsData, setProductsData] = useState([])
    const [productsCategory, setProductsCategory] = useState([])
    const [err, setErr] = useState(false)

    function reduxAddToCart(e, product){
        e.preventDefault()
        dispatch(addToCart({...product, quanity: 1}))
    }

    useEffect(() => {

        async function getCategoriesProduct(){

            try{
                const resp = await fetch(`http://localhost:3333/categories/${id}`)
                const data = await resp.json()

                if(data.status === "ERR"){
                    setErr(true)
                }
                else{
                    setProductsData(data.data)
                    setProductsCategory(data.category)
                }
                
                console.log(data)
            }
            catch{
                setErr(true)
            }

        }

        getCategoriesProduct()

    }, [])

    if(err){
        return <NotFoundPage></NotFoundPage>
    }

    function getDiscount(product){
        const discountPercent = Math.round((1 - product.discont_price / product.price) * 100)
        return discountPercent
    }

  return (
    <div className='mb-20 mx-10 mt-31'>
        <div>
            <h2 className='text-6xl font-bold'>{productsCategory.title}</h2>
            <div>

                <div className='flex flex-wrap gap-8 justify-between mt-10'>
                    {
                        productsData.map(product => (
                            <div key={product.id} className='w-[270px] relative border rounded-sm border-[#DDDDDD] pb-8'>
                                <NavLink to={`/products/${product.id}`}>
                                    <img className='w-[316px] h-[284px]' src={`http://localhost:3333/${product.image}`}></img>
                                    {
                                      product.discont_price && (
                                        <p className='bg-green-600 px-2 text-center text-white text-xl font-semibold rounded-sm absolute top-2 right-2'>-{getDiscount(product)}%</p>
                                      )
                                    }
                                    <div className='flex flex-col mt-5 justify-center'>
                                        <p className='truncate max-w-[250px] mx-auto'>{product.title}</p>
                                        <div className='flex items-end mt-4'>
                                            {
                                                product.discont_price && (
                                                    <div className='flex items-end mt-4'>
                                                        <p className='ml-8 mr-4 text-4xl font-bold'>${product.discont_price}</p>
                                                        <p className='line-through'>${product.price}</p>
                                                    </div>
                                                )
                                            }
                                            {
                                                product.discont_price == null && (
                                                    <div className='flex items-end mt-4'>
                                                        <p className='ml-8 mr-4 text-4xl font-bold'>${product.price}</p>
                                                    </div>
                                                )
                                            }
                                        </div>
                                    </div>
                                </NavLink>
                                <button onClick={(e) => reduxAddToCart(e, product)} className='absolute bottom-40 left-9 bg-green-600 hover:bg-gray-500 text-white px-13 py-3 rounded-sm font-semibold transition-colors'> Add to cart </button>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    </div>
  )
}
