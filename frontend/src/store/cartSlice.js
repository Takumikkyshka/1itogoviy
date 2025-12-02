import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {

        addToCart: (state, action) => {
            const product = action.payload
            const productIndex = state.findIndex(item => item.id === product.id)
            if(productIndex === -1){
                state.push({...product, quanity: product.quanity || 1})
            }
            else{
                state[productIndex].quanity += (product.quanity || 1)
            }
        },
        
        deleteFromCart: (state, action) => {
            const productId = action.payload
            const productIndex = state.findIndex(item => item.id === productId)
            if (productIndex !== -1) {
                state.splice(productIndex, 1)
            }
        },

        updateQuantity: (state, action) => {
            const { productId, quantity } = action.payload
            const productIndex = state.findIndex(item => item.id === productId)
            if (productIndex !== -1) {
                if (quantity <= 0) {
                    state.splice(productIndex, 1)
                } else {
                    state[productIndex].quanity = quantity
                }
            }
        }
    }
})

export const { addToCart, deleteFromCart, updateQuantity } = cartSlice.actions

export default cartSlice.reducer