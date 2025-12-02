import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import {deleteFromCart, updateQuantity } from '../store/cartSlice'
import { NavLink } from 'react-router'

export default function CartPage() {

    const dispatch = useDispatch()
    const cartItems = useSelector((state) => state.cart)
    const [isEmpty, setIsEmpty] = useState(false)
    const [showModal, setShowModal] = useState(false)

    useEffect(() => {
        if(cartItems.length === 0){
            setIsEmpty(true)
        } else {
            setIsEmpty(false)
        }
    }, [cartItems])

    function reduxIncrement(productId, currentQuantity){
        dispatch(updateQuantity({ productId, quantity: currentQuantity + 1 }))
    }

    function reduxDecrement(productId, currentQuantity){
        if (currentQuantity > 1) {
            dispatch(updateQuantity({ productId, quantity: currentQuantity - 1 }))
        }
    }

    function reduxDeleteProduct(productId){
        dispatch(deleteFromCart(productId))
    }

    function getFullPrice(price, count){
        const fullPrice = price * count
        return fullPrice
    }

    function getTotalItems(){
        return cartItems.reduce((total, product) => total + product.quanity, 0)
    }

    function getTotalCost(){
        return cartItems.reduce((total, product) => {
            const price = product.discont_price || product.price
            return total + (price * product.quanity)
        }, 0)
    }

    async function postOrderSend(e){
        e.preventDefault()
        const formData = new FormData(e.target)

        const resp = await fetch('http://localhost:3333/order/send',{
                        method: 'POST', 
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: formData.get('username'),
                phone: formData.get('phone'),
                email: formData.get('email'),
            })
        })

        const data = await resp.json()
        console.log(data)

        if(resp.ok){
            setShowModal(true)
        }
        else{
            console.log('Неизвестная ошибка, повторите попытку позднее.')
        }

    }

    function closeModal(){
        setShowModal(false)
    }

  return (
    <div>

        {showModal && (
            <div className='fixed bg-[#28282866] inset-0 bg-opacity-50 flex items-center justify-center z-50'>
                <div className='bg-green-600 rounded-lg p-8 relative w-[500px] mx-4'>
                    <img src="/src/assets/beliyKrestik.svg" onClick={closeModal} className='absolute top-4 right-4 cursor-pointer'></img>
                    <p className='text-white text-4xl font-bold mt-4'>Congratulatulations!</p>
                    <p className='text-white mt-6 text-xl'>Your order has been successfully placed on the website.</p>
                    <p className='text-white mt-6 text-xl'>A manager will contact you shortly to confirm your order.</p>
                </div>
            </div>
        )}


        <div className='mx-10 my-10'>
            <div className='flex justify-between mb-8'>
                <p className='text-6xl font-bold'>Shopping cart</p>
                <div className='flex items-center'>
                    <NavLink className='text-gray-400 border px-4 py-2 rounded-b-sm' to='/products' >All sale</NavLink>
                </div>
            </div>
        {
            isEmpty && (
                <div className='mb-20'>
                    <p className='text-xl mt-10 mb-8'>Looks like you have no items in your basket currently.</p>
                    <NavLink to="/products" className='flex justify-center items-center bg-green-600 w-[300px] h-[60px] text-white rounded-sm'>Continue Shopping</NavLink>
                </div>
            )
        }
        {
            !isEmpty && (
                <div className='flex'>
                    <div className='flex flex-col gap-4'>
                        {
                            cartItems.map((product) => (
                                <div key={product.id} className='flex w-[750px]'>
                                    <NavLink to={`/products/${product.id}`}><img src={`http://localhost:3333/${product.image}`} className='w-[200px] h-[200px]'></img></NavLink>
                                    <div>
                                        <div className='flex justify-between'>
                                            <p className='text-xl ml-8 my-8'>{product.title}</p>
                                            <img src="/src/assets/krestik.svg" onClick={() => reduxDeleteProduct(product.id)} className='mx-5 cursor-pointer' ></img>
                                        </div>
                                        <div className='flex'>
                                            <div className='flex ml-8'>
                                                <button className='px-4 py-2 border border-[#DDDDDD] cursor-pointer' onClick={() => reduxDecrement(product.id, product.quanity)}>-</button>
                                                <p className='w-[100px] text-center my-auto border border-[#DDDDDD] py-2'>
                                                    {product.quanity}
                                                </p>
                                                <button className='px-4 py-2 border border-[#DDDDDD] cursor-pointer' onClick={() => reduxIncrement(product.id, product.quanity)}>+</button>
                                            </div>
                                            <div>
                                                {
                                                    product.discont_price && (
                                                        <div className='flex items-end mt-4'>
                                                            <p className='ml-8 mr-4 text-4xl font-bold'>
                                                                ${getFullPrice(product.discont_price, product.quanity)}
                                                            </p>
                                                            <p className='line-through'>
                                                                ${getFullPrice(product.price, product.quanity)}
                                                            </p>
                                                        </div>
                                                    )
                                                }
                                                {
                                                    product.discont_price == null && (
                                                        <div className='flex items-end mt-4'>
                                                            <p className='ml-8 mr-4 text-4xl font-bold'>
                                                                ${getFullPrice(product.price, product.quanity)}
                                                            </p>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className='ml-8 bg-[#F1F3F4] w-[500px]'>
                        <p className='text-[40px] font-bold ml-5 mt-2'>Order details</p>
                        <div className='flex ml-5'>
                            <p className='text-[#8B8B8B] text-[40px] flex-[1]'>{getTotalItems()} Items Total</p>
                            <div className='flex-[1] justify-end items-end'>
                                <p className='pt-15 text-5xl font-bold'>${getTotalCost()}</p>
                            </div>
                        </div>
                        <form className='flex flex-col gap-4 pt-8' onSubmit={(e) => postOrderSend(e)}>
                            <input className='border ml-5 py-4 px-8 mr-8 border-[#DDDDDD] rounded-sm placeholder:text-[#8B8B8B] focus:outline-none focus:text-[#8B8B8B] text-[#8B8B8B bg-[white]' type="text" name="username" placeholder='Name'></input>
                            <input className='border ml-5 py-4 px-8 mr-8 border-[#DDDDDD] rounded-sm placeholder:text-[#8B8B8B] focus:outline-none focus:text-[#8B8B8B] text-[#8B8B8B bg-[white]' type="text" name="phone" placeholder='Phone number'></input>
                            <input className='border ml-5 py-4 px-8 mr-8 border-[#DDDDDD] rounded-sm placeholder:text-[#8B8B8B] focus:outline-none focus:text-[#8B8B8B] text-[#8B8B8B bg-[white]' type="text" name="email" placeholder='Email'></input>
                            <button className='border ml-5 mb-5 py-4 mt-4 px-8 mr-8 border-[#DDDDDD] rounded-sm text-black bg-white font-semibold text-xl'>Order</button>
                        </form>
                    </div>
                </div>
            )
        }
        </div>
    </div>
  )
}
