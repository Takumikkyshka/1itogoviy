import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import NotFoundPage from './NotFoundPage'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'

export default function ProductPage() {

    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true) // я не понимаю почему без этого не работает, бред полный
    const [err, setErr] = useState(false)

    const [quanity, setQuanity] = useState(1)
    const dispatch = useDispatch()

    function reduxIncrement(){
        setQuanity(quanity + 1)
    }
    function reduxDecrement(){
        setQuanity(quanity - 1)
    }

    function reduxAddToCart(){
        const productQuanity = { ...product, quanity: quanity}
        dispatch(addToCart(productQuanity))

        setQuanity(1)
    }

    useEffect(() => {

        async function GetOneProductFromAPI(){
        
            try{
                const resp = await fetch(`http://localhost:3333/products/${id}`)
                const data = await resp.json()

                if(data.status === "ERR"){
                    setErr(true)
                    setLoading(false)
                }else{
                    setProduct(data[0])
                    setLoading(false)
                }
            }
            catch{
                setLoading(false)
                setErr(true)   
            }

        }
        GetOneProductFromAPI()
    }, [])


    if(loading){
        return <div>loading...</div> // Я НЕ ПОНИМАЮ ПОЧЕМУ БЕЗ ЭТОГО НЕ РАБОТАЕТ ЗАДОЛБАЛО Я ИДИОТ 
    }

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
                <div className='flex'>
                    <img className='w-[750px] h-[550px]' src={`http://localhost:3333/${product.image}`}></img>
                    <div className='ml-8'>
                        <h2 className='text-4xl font-bold'>{product.title}</h2>
                        <div>
                            {
                                product.discont_price && (
                                    <div className='flex items-end mt-8'>
                                        <p className=' mr-8 text-6xl font-bold'>${product.discont_price}</p>
                                        <p className='line-through text-4xl'>${product.price}</p>
                                        <p className='bg-green-600 px-3 py-0.5 text-center text-white text-xl font-semibold rounded-sm self-start ml-6'>-{getDiscount(product)}%</p>
                                    </div>
                                )
                            }
                            {
                                product.discont_price == null && (
                                        <div className='flex items-end mt-8'>
                                            <p className=' mr-4 text-6xl font-bold'>${product.price}</p>

                                        </div>
                                    )
                            }
                            {/* {
                                product.discont_price == null && (
                                    <div className='flex items-end mt-8'>
                                        <p className=' mr-4 text-6xl font-bold'>${productData.price}</p>
                                    </div>
                                )
                            } */}

                            <div className='flex mt-8 items-center'>
                                <div className='flex mr-8'>
                                    <button className='px-4 py-2 border border-[#DDDDDD] cursor-pointer' onClick={reduxDecrement}>-</button>
                                    <p className='w-[100px] text-center my-auto border border-[#DDDDDD] py-2'>{quanity}</p>
                                    <button className='px-4 py-2 border border-[#DDDDDD] cursor-pointer' onClick={reduxIncrement}>+</button>
                                </div>
                                <div>
                                    <button className='bg-green-600 w-[320px] text-white py-2 rounded-sm cursor-pointer' onClick={reduxAddToCart}>Add to cart</button>
                                </div>
                            </div>
                            <div className='mt-8'>
                                <p className='text-xl font-semibold'>Description</p>
                                <p className='mt-4'>{product.description}</p>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}
