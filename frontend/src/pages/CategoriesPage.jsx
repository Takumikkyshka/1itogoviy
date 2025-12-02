import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router'

export default function CategoriesPage() {

    const [categories, setCategories] = useState([])

    useEffect(() => {

        async function getCategoriesFromAPI(){

            const resp = await fetch('http://localhost:3333/categories/all')
            const data = await resp.json()
            setCategories(data)
        }

        getCategoriesFromAPI()
    }, [])


  return (
    <div className='px-10 pb-20 mt-31'>
      <div className='flex justify-between'>
        <h3 className='text-6xl font-bold'>Categories</h3>
      </div>
      <div className='flex justify-between pt-13 gap-8'>
        {
            categories.map(category => (
              <NavLink key={category.id} to={`/categories/${category.id}`}>
                <div>
                    <img className='w-[248px] h-[350px]' src={`http://localhost:3333/${category.image}`}></img>
                    <p className='text-center pt-4 text-xl'>{category.title}</p>
                </div>
                </NavLink>
            ))
        }
      </div>
    </div>
  )
}
