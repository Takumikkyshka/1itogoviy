import React from 'react'
import Promo from '../components/Promo'
import Categories from '../components/Categories'
import Discount from '../components/Discount'
import Sale from '../components/Sale'

export default function IndexPage() {
  return (
    <div>
        <Promo></Promo>
        <Categories></Categories>
        <Discount></Discount>
        <Sale></Sale>
    </div>
  )
}
