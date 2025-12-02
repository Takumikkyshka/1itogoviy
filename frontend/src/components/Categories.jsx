import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'

export default function Categories() {

    const [categories, setCategories] = useState([])

    useEffect(() => {

        async function getCategoriesFromAPI(){

            const resp = await fetch('http://localhost:3333/categories/all')
            const data = await resp.json()
            setCategories(data)
        }

        getCategoriesFromAPI()
    }, [])

    const categories4 = categories.slice(0, 4)

  return (
    <div className='px-10 pb-20'>
      <div className='flex justify-between'>
        <h3 className='text-6xl font-bold'>Categories</h3>
        <div className='flex items-end'>
            <NavLink className='text-gray-400 border px-4 py-2 rounded-b-sm' to='/categories' >All categories</NavLink>
        </div>
      </div>
      <div className='flex justify-between pt-13 gap-8'>
        {
            categories4.map(category => (
              <NavLink key={category.id} to={`/categories/${category.id}`}>
                <div>
                    <img className='w-[316px] h-[350px]' src={`http://localhost:3333/${category.image}`}></img>
                    <p className='text-center pt-4 text-xl'>{category.title}</p>
                </div>
                </NavLink>
            ))
        }
      </div>
    </div>
  )
}
